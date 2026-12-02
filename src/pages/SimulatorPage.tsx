import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { CarShell } from '../components/CarShell';
import { DemoControlPanel } from '../components/DemoControlPanel';
import { ConsentScreen } from '../components/car/ConsentScreen';
import { HomeScreen } from '../components/car/HomeScreen';
import { PlanningScreen } from '../components/car/PlanningScreen';
import { PlanResultScreen } from '../components/car/PlanResultScreen';
import { DrivingView } from '../components/car/DrivingView';
import {
  ChargingScreen,
  ArrivalScreen,
  CarPassportScreen,
  EndCardScreen,
} from '../components/car/ChargingArrivalScreens';
import { JourneyMap } from '../components/car/JourneyMap';
import { stopSpeech } from '../utils/speech';

export const SimulatorPage: React.FC = () => {
  const screen = useDemoStore((s) => s.screen);
  const activeApp = useDemoStore((s) => s.activeApp);
  const driveState = useDemoStore((s) => s.driveState);
  const stops = useDemoStore((s) => s.stops);
  const carProgress = useDemoStore((s) => s.carProgress);
  const lang = useDemoStore((s) => s.lang);
  const guidedDemoRunning = useDemoStore((s) => s.guidedDemoRunning);
  const setGuidedDemoState = useDemoStore((s) => s.setGuidedDemoState);
  const prefersReduced = useReducedMotion();

  const t = getTranslations(lang);

  const timeoutsRef = useRef<number[]>([]);
  const intervalRef = useRef<number | null>(null);
  const typingRef = useRef<number | null>(null);

  const clearGuidedTimers = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (typingRef.current) {
      window.clearInterval(typingRef.current);
      typingRef.current = null;
    }
  };

  // Stop timers if user paused guided demo via any manual control
  useEffect(() => {
    if (!guidedDemoRunning) {
      clearGuidedTimers();
    }
  }, [guidedDemoRunning]);

  useEffect(() => {
    return () => {
      clearGuidedTimers();
    };
  }, []);

  const stopGuided = () => {
    clearGuidedTimers();
    stopSpeech();
    setGuidedDemoState(false);
  };

  const skipGuided = () => {
    clearGuidedTimers();
    stopSpeech();
    const st = useDemoStore.getState();
    st.setPartnerToastVisible(false);
    st.setGuidedDemoState(false, 90, 'stamp');
    st.setDriveState('PARKED', true);
    st.setScreen('end_card');
  };

  const startGuided = () => {
    clearGuidedTimers();
    stopSpeech();

    const store = useDemoStore.getState();
    const isFr = store.lang === 'fr';
    const sentence = isFr
      ? 'Planifie la Loire avec deux enfants et une recharge.'
      : 'Plan the Loire with two kids and a charging stop.';

    // Reset relevant trip state to t=0 (Home, Parked, 09:40)
    store.acceptConsent();
    store.setActiveApp('journeys');
    store.setDriveState('PARKED', true);
    store.setClock('09:40');
    store.setPromptText('');
    store.setHighlightedStopId(null);
    store.setPartnerToastVisible(false);
    store.setScreen('home');
    store.setGuidedDemoState(true, 0, 'plan');

    const startedAt = Date.now();
    intervalRef.current = window.setInterval(() => {
      const elapsed = (Date.now() - startedAt) / 1000;
      useDemoStore.getState().setGuidedDemoState(true, Math.min(90, elapsed));
    }, 250);

    // 0s -> 3.5s: Type sentence character by character
    let charIdx = 0;
    typingRef.current = window.setInterval(() => {
      charIdx += 1;
      useDemoStore.getState().setPromptText(sentence.slice(0, charIdx));
      if (charIdx >= sentence.length && typingRef.current) {
        window.clearInterval(typingRef.current);
        typingRef.current = null;
      }
    }, 65);

    const schedule = (sec: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        if (!useDemoStore.getState().guidedDemoRunning) return;
        fn();
      }, sec * 1000);
      timeoutsRef.current.push(id);
    };

    // 4s: Planning screen (auto transitions to plan_result at 6.5s)
    schedule(4, () => {
      useDemoStore.getState().submitPlan(sentence, true);
    });

    // 7s - 11s: Highlight each stop row in turn
    schedule(7.2, () => useDemoStore.getState().setHighlightedStopId('s1'));
    schedule(8.6, () => useDemoStore.getState().setHighlightedStopId('s2'));
    schedule(10.0, () => useDemoStore.getState().setHighlightedStopId('s3'));
    schedule(11.3, () => useDemoStore.getState().setHighlightedStopId(null));

    // 12s: Start journey -> Moving 92 km/h, clock 11:30, Story starts
    schedule(12, () => {
      useDemoStore.getState().setGuidedDemoState(true, 12, 'quiz');
      useDemoStore.getState().startJourney(true);
    });

    // 22s: Nav prompt -> HIGH_WORKLOAD for 3s, story pauses, resumes 2s after
    schedule(22, () => {
      useDemoStore.getState().triggerNavPrompt(3000, true);
    });

    // 36s: Quiz Q1 with listening ring
    schedule(36, () => {
      useDemoStore.getState().startQuiz(0);
    });

    // 41s: Auto-answer "A castle"
    schedule(41, () => {
      useDemoStore.getState().answerQuiz('castle');
    });

    // 46s: Clock 12:15 -> Parked at charger
    schedule(46, () => {
      useDemoStore.getState().setGuidedDemoState(true, 46, 'charging');
      useDemoStore.getState().goToCharging(true);
    });

    // 58s: Clock 12:20 -> Arrival at Chambord + dwell bar + stamp award
    schedule(58, () => {
      useDemoStore.getState().setGuidedDemoState(true, 58, 'stamp');
      useDemoStore.getState().arriveAtChambord(true);
    });
    schedule(60, () => {
      useDemoStore.getState().completeDwell(true);
    });

    // 68s: Auto-open Passport in the car: new stamp glows
    schedule(68, () => {
      useDemoStore.getState().setScreen('passport');
    });

    // 75s: Split overlay toast for Partner dashboard
    schedule(75, () => {
      useDemoStore.getState().setPartnerToastVisible(true);
    });

    // 90s: End card
    schedule(90, () => {
      clearGuidedTimers();
      useDemoStore.getState().setPartnerToastVisible(false);
      useDemoStore.getState().setGuidedDemoState(false, 90, 'stamp');
      useDemoStore.getState().setScreen('end_card');
    });
  };

  // Enforce global drive-state rules (§5.4): when MOVING or HIGH_WORKLOAD, Journeys collapses to DrivingView
  const renderCarContent = () => {
    if (activeApp === 'maps') {
      return (
        <div className="w-full h-full relative">
          <JourneyMap
            mode={driveState === 'PARKED' ? 'plan' : 'driving'}
            stops={stops}
            carProgress={carProgress}
          />
          <div className="absolute top-3 left-4 z-20 px-4 py-2 rounded-full bg-cabin-surface/90 border border-cabin-line text-[15px] font-semibold text-white">
            Google Maps · {t.routeHeader}
          </div>
        </div>
      );
    }

    if (driveState === 'MOVING' || driveState === 'HIGH_WORKLOAD') {
      return <DrivingView />;
    }

    switch (screen) {
      case 'consent':
        return <ConsentScreen />;
      case 'home':
        return <HomeScreen />;
      case 'planning':
        return <PlanningScreen />;
      case 'plan_result':
        return <PlanResultScreen />;
      case 'driving':
        return <DrivingView />;
      case 'charging':
        return <ChargingScreen />;
      case 'arrival':
        return <ArrivalScreen />;
      case 'passport':
        return <CarPassportScreen />;
      case 'end_card':
        return <EndCardScreen onReplay={startGuided} />;
      default:
        return <HomeScreen />;
    }
  };

  const screenKey =
    activeApp === 'maps'
      ? 'maps'
      : driveState !== 'PARKED'
      ? 'driving-active'
      : screen;

  return (
    <div className="flex-1 flex overflow-hidden bg-page-bg">
      {/* Main car simulator canvas */}
      <main className="flex-1 flex items-center justify-center p-6 overflow-hidden">
        <CarShell>
          <AnimatePresence mode="wait">
            <motion.div
              key={screenKey}
              initial={{ opacity: 0, x: prefersReduced ? 0 : 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: prefersReduced ? 0 : -8 }}
              transition={{ duration: prefersReduced ? 0.15 : 0.25, ease: 'easeOut' }}
              className="w-full h-full"
            >
              {renderCarContent()}
            </motion.div>
          </AnimatePresence>
        </CarShell>
      </main>

      {/* Demo control panel (right, 360px) */}
      <DemoControlPanel
        onStartGuided={startGuided}
        onStopGuided={stopGuided}
        onSkipGuided={skipGuided}
      />
    </div>
  );
};
