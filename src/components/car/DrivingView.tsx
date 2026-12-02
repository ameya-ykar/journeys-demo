import React, { useEffect } from 'react';
import { CornerUpRight, Mic, Check, PauseCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';
import { stories, quiz } from '../../data/content';
import { JourneyMap } from './JourneyMap';
import { DiamondPlaceholder } from '../BrandAssets';

const AudioWave: React.FC<{ active: boolean }> = ({ active }) => {
  const heights = [12, 22, 16, 26, 14];
  return (
    <div className="flex items-end gap-1 h-7 w-8 justify-center" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-renault-yellow"
          animate={
            active
              ? {
                  height: [6, h, 8, Math.max(10, h - 6), 6],
                }
              : { height: 6 }
          }
          transition={
            active
              ? {
                  duration: 0.9 + i * 0.14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
        />
      ))}
    </div>
  );
};

const ProgressRing: React.FC<{ progress: number }> = ({ progress }) => {
  const r = 18;
  const c = 2 * Math.PI * r;
  const dash = c * (1 - Math.max(0, Math.min(1, progress)));
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0 -rotate-90">
      <circle cx="22" cy="22" r={r} fill="none" stroke="#2E2E2E" strokeWidth="3.5" />
      <circle
        cx="22"
        cy="22"
        r={r}
        fill="none"
        stroke="#EFDF00"
        strokeWidth="3.5"
        strokeDasharray={c}
        strokeDashoffset={dash}
        strokeLinecap="round"
      />
    </svg>
  );
};

export const DrivingView: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const driveState = useDemoStore((s) => s.driveState);
  const stops = useDemoStore((s) => s.stops);
  const carProgress = useDemoStore((s) => s.carProgress);
  const setCarProgress = useDemoStore((s) => s.setCarProgress);
  const navBannerVisible = useDemoStore((s) => s.navBannerVisible);
  const audioMode = useDemoStore((s) => s.audioMode);
  const currentStoryIndex = useDemoStore((s) => s.currentStoryIndex);
  const storyProgress = useDemoStore((s) => s.storyProgress);
  const setStoryProgress = useDemoStore((s) => s.setStoryProgress);
  const storyPausedForNav = useDemoStore((s) => s.storyPausedForNav);
  const quizIndex = useDemoStore((s) => s.quizIndex);
  const quizStatus = useDemoStore((s) => s.quizStatus);
  const quizCountdown = useDemoStore((s) => s.quizCountdown);
  const tickQuizCountdown = useDemoStore((s) => s.tickQuizCountdown);
  const familyScore = useDemoStore((s) => s.familyScore);
  const stamps = useDemoStore((s) => s.stamps);
  const showCarToast = useDemoStore((s) => s.showCarToast);
  const prefersReduced = useReducedMotion();

  const t = getTranslations(lang);
  const loireCollected = stamps.filter((s) => s.set === 'loire' && s.collected).length;
  const isHighWorkload = driveState === 'HIGH_WORKLOAD';

  // Gentle car movement & story progress while driving
  useEffect(() => {
    if (driveState === 'PARKED') return;
    const id = window.setInterval(() => {
      const st = useDemoStore.getState();
      if (st.driveState !== 'PARKED' && st.carProgress < 0.96) {
        setCarProgress(Math.min(0.96, st.carProgress + 0.0045));
      }
      if (
        st.audioMode === 'story' &&
        !st.storyPausedForNav &&
        st.driveState === 'MOVING' &&
        st.storyProgress < 1
      ) {
        setStoryProgress(Math.min(1, st.storyProgress + 0.015));
      }
    }, 300);
    return () => window.clearInterval(id);
  }, [driveState, setCarProgress, setStoryProgress]);

  // Quiz 8s countdown tick
  useEffect(() => {
    if (audioMode !== 'quiz') return;
    const id = window.setInterval(() => {
      tickQuizCountdown();
    }, 1000);
    return () => window.clearInterval(id);
  }, [audioMode, tickQuizCountdown]);

  const currentStory = stories[currentStoryIndex] ?? stories[0];
  const currentQuiz = quiz[quizIndex] ?? quiz[0];
  const quizOptions = lang === 'fr' ? currentQuiz.options_fr : currentQuiz.options_en;
  const quizQuestion = lang === 'fr' ? currentQuiz.q_fr : currentQuiz.q_en;

  const handleScreenTapWhileMoving = () => {
    if (driveState !== 'PARKED') {
      showCarToast(t.availableWhenParked);
    }
  };

  return (
    <div
      className="w-full h-full relative bg-cabin-bg overflow-hidden"
      onClick={handleScreenTapWhileMoving}
    >
      {/* Full-screen dark map */}
      <JourneyMap mode="driving" stops={stops} carProgress={carProgress} />

      {/* Top nav banner (Maps style) */}
      <AnimatePresence>
        {(navBannerVisible || isHighWorkload) && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0.15 : 0.25 }}
            className={`absolute top-3 left-4 z-20 rounded-card bg-status-info text-white flex items-center gap-3.5 px-5 border border-white/15 pointer-events-none transition-all ${
              isHighWorkload ? 'h-[82px] right-48' : 'h-[68px] max-w-[540px]'
            }`}
          >
            <CornerUpRight className={`${isHighWorkload ? 'w-9 h-9' : 'w-7 h-7'} shrink-0`} />
            <span className={`${isHighWorkload ? 'text-[21px]' : 'text-[18px]'} font-semibold leading-tight`}>
              {t.navInstruction}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High workload paused chip (top centre) */}
      <AnimatePresence>
        {(isHighWorkload || storyPausedForNav) && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[98px] left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-cabin-bg/95 border border-status-warning text-status-warning text-[15px] font-medium flex items-center gap-2 pointer-events-none"
          >
            <PauseCircle className="w-4 h-4" />
            <span>{t.pausedForNav}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Family score chip top-left (below nav banner if shown) */}
      {(audioMode === 'quiz' || familyScore > 1) && !isHighWorkload && (
        <div
          className={`absolute left-4 z-20 px-3.5 py-1.5 rounded-full bg-cabin-surface/90 border border-cabin-line text-[15px] font-semibold text-white flex items-center gap-2 pointer-events-none ${
            navBannerVisible ? 'top-[88px]' : 'top-3'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-renault-yellow" />
          <span>
            {t.familyScore} {familyScore}
          </span>
        </div>
      )}

      {/* Minimal card (bottom-left) — slides out during HIGH_WORKLOAD, NO buttons */}
      <AnimatePresence>
        {!isHighWorkload && audioMode !== 'idle' && (
          <motion.div
            key={audioMode}
            initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
            transition={{ duration: prefersReduced ? 0.15 : 0.35, ease: 'easeOut' }}
            className={`absolute bottom-4 left-4 z-20 w-[380px] rounded-card bg-cabin-surface/92 backdrop-blur-sm border border-cabin-line pointer-events-none ${
              audioMode === 'quiz' ? 'min-h-[180px] p-4' : 'h-[96px] px-4 py-3'
            }`}
          >
            {audioMode === 'story' ? (
              <div className="h-full flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <AudioWave active={!storyPausedForNav && driveState === 'MOVING'} />
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium text-text-secondary">
                      {t.storyPrefix}
                    </div>
                    <div className="text-[18px] font-semibold text-white truncate">
                      {lang === 'fr' ? currentStory.titleFr : currentStory.titleEn}
                    </div>
                  </div>
                </div>
                <ProgressRing progress={storyProgress} />
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full gap-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-medium text-text-secondary">
                      {t.quizForPassengers} · {quizIndex + 1} {t.of} {quiz.length}
                    </div>
                    <div className="text-[19px] leading-[24px] font-semibold text-white mt-0.5">
                      {quizQuestion}
                    </div>
                  </div>

                  {/* Listening countdown ring around mic glyph */}
                  <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                    <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
                      <circle cx="22" cy="22" r="18" fill="none" stroke="#2E2E2E" strokeWidth="3" />
                      {(quizStatus === 'listening' || quizStatus === 'retry') && (
                        <circle
                          cx="22"
                          cy="22"
                          r="18"
                          fill="none"
                          stroke="#EFDF00"
                          strokeWidth="3"
                          strokeDasharray={2 * Math.PI * 18}
                          strokeDashoffset={2 * Math.PI * 18 * (1 - quizCountdown / 8)}
                          strokeLinecap="round"
                        />
                      )}
                    </svg>
                    <Mic
                      className={`w-4 h-4 absolute ${
                        quizStatus === 'listening' || quizStatus === 'retry'
                          ? 'text-renault-yellow'
                          : 'text-text-tertiary'
                      }`}
                    />
                  </div>
                </div>

                {/* 3 non-interactive spoken option pills */}
                <div className="flex items-center gap-2 flex-wrap">
                  {quizOptions.map((opt, idx) => {
                    const isAnswer = idx === currentQuiz.answer;
                    const highlightSuccess =
                      (quizStatus === 'correct' && isAnswer) ||
                      (quizStatus === 'revealed' && isAnswer);
                    return (
                      <div
                        key={opt}
                        className={`px-3.5 py-1.5 rounded-full text-[15px] font-semibold border flex items-center gap-1.5 transition-colors ${
                          highlightSuccess
                            ? 'bg-status-success/20 border-status-success text-status-success'
                            : 'bg-cabin-surface-2 border-cabin-line text-white'
                        }`}
                      >
                        {highlightSuccess && <Check className="w-4 h-4 stroke-[2.5]" />}
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>

                {quizStatus === 'retry' && (
                  <div className="text-[14px] text-renault-yellow font-medium">
                    {t.quizRetryVoice}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Passport mini-counter bottom-right */}
      {!isHighWorkload && (
        <div className="absolute bottom-4 right-4 z-20 px-4 py-2 rounded-full bg-cabin-surface/90 border border-cabin-line flex items-center gap-2 text-[15px] font-semibold text-white pointer-events-none">
          <DiamondPlaceholder size={16} className="text-renault-yellow" />
          <span>{loireCollected} / 12</span>
        </div>
      )}
    </div>
  );
};
