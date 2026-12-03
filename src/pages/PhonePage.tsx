import React, { useEffect, useState } from 'react';
import {
  Bluetooth,
  Mic,
  Send,
  Compass,
  Award,
  Home,
  MapPin,
  CornerUpRight,
  PauseCircle,
  Check,
  Zap,
  Footprints,
  Wifi,
  Signal,
  Battery,
  Lock,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { family, readyMadeJourneys } from '../data/family';
import { stories, quiz } from '../data/content';
import { JourneyMap } from '../components/car/JourneyMap';
import {
  ChateauLineArt,
  DiamondPlaceholder,
  JourneysWordmark,
  StampBadge,
} from '../components/BrandAssets';
import { DemoControlPanel } from '../components/DemoControlPanel';

const MobileAudioWave: React.FC<{ active: boolean }> = ({ active }) => {
  const heights = [10, 20, 14, 22, 12];
  return (
    <div className="flex items-end gap-0.5 h-6 w-6 justify-center shrink-0" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-renault-yellow"
          animate={active ? { height: [5, h, 7, Math.max(8, h - 5), 5] } : { height: 5 }}
          transition={
            active
              ? { duration: 0.85 + i * 0.14, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
        />
      ))}
    </div>
  );
};

export const PhonePage: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const arm = useDemoStore((s) => s.arm);
  const clock = useDemoStore((s) => s.clock);
  const driveState = useDemoStore((s) => s.driveState);
  const speed = useDemoStore((s) => s.speed);
  const screen = useDemoStore((s) => s.screen);
  const setScreen = useDemoStore((s) => s.setScreen);
  const acceptConsent = useDemoStore((s) => s.acceptConsent);
  const promptText = useDemoStore((s) => s.promptText);
  const setPromptText = useDemoStore((s) => s.setPromptText);
  const submitPlan = useDemoStore((s) => s.submitPlan);
  const selectReadyMade = useDemoStore((s) => s.selectReadyMade);
  const selectedMembers = useDemoStore((s) => s.selectedMembers);
  const toggleMember = useDemoStore((s) => s.toggleMember);
  const stops = useDemoStore((s) => s.stops);
  const startJourney = useDemoStore((s) => s.startJourney);
  const carProgress = useDemoStore((s) => s.carProgress);
  const setCarProgress = useDemoStore((s) => s.setCarProgress);
  const navBannerVisible = useDemoStore((s) => s.navBannerVisible);
  const audioMode = useDemoStore((s) => s.audioMode);
  const currentStoryIndex = useDemoStore((s) => s.currentStoryIndex);
  const storyPausedForNav = useDemoStore((s) => s.storyPausedForNav);
  const quizIndex = useDemoStore((s) => s.quizIndex);
  const quizStatus = useDemoStore((s) => s.quizStatus);
  const quizCountdown = useDemoStore((s) => s.quizCountdown);
  const tickQuizCountdown = useDemoStore((s) => s.tickQuizCountdown);
  const familyScore = useDemoStore((s) => s.familyScore);
  const arrivalPhase = useDemoStore((s) => s.arrivalPhase);
  const dwellProgress = useDemoStore((s) => s.dwellProgress);
  const arriveAtChambord = useDemoStore((s) => s.arriveAtChambord);
  const completeDwell = useDemoStore((s) => s.completeDwell);
  const stamps = useDemoStore((s) => s.stamps);
  const newlyCollectedStampId = useDemoStore((s) => s.newlyCollectedStampId);
  const creditEuros = useDemoStore((s) => s.creditEuros);
  const carToast = useDemoStore((s) => s.carToast);
  const showCarToast = useDemoStore((s) => s.showCarToast);
  const jumpToMoment = useDemoStore((s) => s.jumpToMoment);
  const prefersReduced = useReducedMotion();

  const t = getTranslations(lang);
  const [passportTab, setPassportTab] = useState<'loire' | 'normandy'>('loire');
  const isMoving = driveState !== 'PARKED';
  const isHighWorkload = driveState === 'HIGH_WORKLOAD';

  // Keep car progress & quiz countdown alive when viewing Phone tab
  useEffect(() => {
    if (!isMoving) return;
    const id = window.setInterval(() => {
      const st = useDemoStore.getState();
      if (st.driveState !== 'PARKED' && st.carProgress < 0.96) {
        setCarProgress(Math.min(0.96, st.carProgress + 0.0045));
      }
    }, 300);
    return () => window.clearInterval(id);
  }, [isMoving, setCarProgress]);

  useEffect(() => {
    if (audioMode !== 'quiz') return;
    const id = window.setInterval(() => tickQuizCountdown(), 1000);
    return () => window.clearInterval(id);
  }, [audioMode, tickQuizCountdown]);

  const currentStory = stories[currentStoryIndex] ?? stories[0];
  const currentQuiz = quiz[quizIndex] ?? quiz[0];
  const quizOptions = lang === 'fr' ? currentQuiz.options_fr : currentQuiz.options_en;
  const quizQuestion = lang === 'fr' ? currentQuiz.q_fr : currentQuiz.q_en;
  const loireCollected = stamps.filter((s) => s.set === 'loire' && s.collected).length;
  const totalCollected = stamps.filter((s) => s.collected).length;
  const visibleStamps = stamps.filter((s) => s.set === passportTab);

  const renderMobileContent = () => {
    if (isMoving) {
      return (
        <div
          className="w-full h-full relative bg-cabin-bg flex flex-col"
          onClick={() => showCarToast(t.availableWhenParked)}
        >
          {/* Full portrait Google Maps */}
          <div className="flex-1 relative">
            <JourneyMap
              mode="driving"
              stops={stops}
              carProgress={carProgress}
              badgePosition="top-left"
            />

            {/* Nav banner */}
            <AnimatePresence>
              {(navBannerVisible || isHighWorkload) && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-12 left-3 right-3 z-20 rounded-card bg-status-info text-white px-3.5 py-2.5 flex items-center gap-2.5 pointer-events-none"
                >
                  <CornerUpRight className="w-6 h-6 shrink-0" />
                  <span className="text-[14px] font-semibold leading-snug">{t.navInstruction}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* High workload paused chip */}
            {(isHighWorkload || storyPausedForNav) && (
              <div className="absolute top-28 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-cabin-bg/95 border border-status-warning text-status-warning text-[12px] font-semibold flex items-center gap-1.5 whitespace-nowrap pointer-events-none">
                <PauseCircle className="w-3.5 h-3.5" />
                <span>{t.pausedForNav}</span>
              </div>
            )}

            {/* Floating minimal story / quiz card */}
            {!isHighWorkload && audioMode !== 'idle' && (
              <div className="absolute bottom-3 left-3 right-3 z-20 rounded-card bg-cabin-surface/95 border border-cabin-line p-3.5 pointer-events-none">
                {audioMode === 'story' ? (
                  <div className="flex items-center gap-3">
                    <MobileAudioWave active={!storyPausedForNav} />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                        {t.storyPrefix}
                      </div>
                      <div className="text-[15px] font-semibold text-white truncate">
                        {lang === 'fr' ? currentStory.titleFr : currentStory.titleEn}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-semibold text-text-secondary">
                          {t.quizForPassengers} · {t.familyScore} {familyScore}
                        </div>
                        <div className="text-[15px] font-semibold text-white leading-snug">
                          {quizQuestion}
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full border-2 border-renault-yellow flex items-center justify-center text-[11px] font-bold text-renault-yellow shrink-0">
                        {quizStatus === 'listening' || quizStatus === 'retry' ? `${quizCountdown}s` : '✓'}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quizOptions.map((opt, idx) => {
                        const highlight =
                          (quizStatus === 'correct' || quizStatus === 'revealed') &&
                          idx === currentQuiz.answer;
                        return (
                          <span
                            key={opt}
                            className={`px-2.5 py-1 rounded-full text-[12px] font-semibold border inline-flex items-center gap-1 ${
                              highlight
                                ? 'bg-status-success/20 border-status-success text-status-success'
                                : 'bg-cabin-surface-2 border-cabin-line text-white'
                            }`}
                          >
                            {highlight && <Check className="w-3 h-3" />}
                            {opt}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bluetooth lock bar */}
          <div className="px-3.5 py-2.5 bg-renault-black border-t border-cabin-line flex items-center justify-center gap-2 text-[12px] text-text-secondary">
            <Lock className="w-3.5 h-3.5 text-renault-yellow shrink-0" />
            <span className="truncate">{t.phoneDrivingLocked}</span>
          </div>
        </div>
      );
    }

    if (screen === 'consent') {
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between bg-cabin-bg">
          <div className="space-y-2 pt-2">
            <JourneysWordmark className="text-[22px]" />
            <h1 className="text-[20px] font-semibold text-white">{t.welcomeTitle}</h1>
            <p className="text-[13px] text-text-secondary leading-relaxed">{t.welcomeSub}</p>
          </div>
          <div className="space-y-2">
            {[t.consent1Title, t.consent2Title, t.consent3Title].map((label) => (
              <div
                key={label}
                className="p-3 rounded-card bg-cabin-surface border border-cabin-line flex items-center justify-between gap-2 text-[13px] text-white"
              >
                <span>{label}</span>
                <span className="w-4 h-4 rounded-full bg-renault-yellow shrink-0" />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={acceptConsent}
            className="w-full h-12 rounded-btn bg-renault-yellow text-black font-semibold text-[15px]"
          >
            {t.continueBtn}
          </button>
        </div>
      );
    }

    if (screen === 'planning') {
      return (
        <div className="w-full h-full p-5 flex flex-col justify-center gap-4 bg-cabin-bg">
          <div className="self-end max-w-[85%] px-3.5 py-2.5 rounded-card bg-cabin-surface-2 border border-cabin-line text-[14px] text-white">
            “{promptText}”
          </div>
          <div className="p-4 rounded-card bg-cabin-surface border border-cabin-line space-y-3">
            <div className="text-[16px] font-semibold text-white">{t.planningTitle}</div>
            {[t.planCheck1, t.planCheck2, t.planCheck3].map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-[13px] text-white">
                <span className="w-5 h-5 rounded-full bg-renault-yellow text-black flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (screen === 'plan_result') {
      return (
        <div className="w-full h-full flex flex-col bg-cabin-bg">
          {/* Top half Google Maps */}
          <div className="h-[42%] relative border-b border-cabin-line shrink-0">
            <JourneyMap mode="plan" stops={stops} badgePosition="bottom-left" />
          </div>
          {/* Bottom sheet stops */}
          <div className="flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="text-[15px] font-semibold text-white">{t.routeHeader}</div>
              <div className="text-[12px] text-text-secondary">{t.routeSub}</div>
            </div>
            <div className="flex-1 overflow-y-auto cabin-scroll my-2 space-y-1.5">
              {stops.map((stop) => {
                const isPartner = stop.label === 'partner';
                return (
                  <div
                    key={stop.id}
                    className="p-2.5 rounded-btn bg-cabin-surface border border-cabin-line flex items-center gap-2.5"
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                        isPartner ? 'bg-partner-label text-black' : 'bg-renault-yellow text-black'
                      }`}
                    >
                      {stop.n}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-white truncate">
                        {lang === 'fr' ? stop.nameFr : stop.nameEn}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border ${
                            isPartner
                              ? 'border-partner-label text-partner-label'
                              : 'border-renault-yellow text-renault-yellow'
                          }`}
                        >
                          {isPartner ? t.partnerOffer : t.journeysPick}
                        </span>
                        <span className="text-[11px] text-text-secondary truncate">
                          {lang === 'fr' ? stop.subtitleFr : stop.subtitleEn}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => startJourney()}
              className="w-full h-12 rounded-btn bg-renault-yellow text-black font-semibold text-[15px]"
            >
              {t.startJourney}
            </button>
          </div>
        </div>
      );
    }

    if (screen === 'charging') {
      return (
        <div className="w-full h-full p-4 flex flex-col justify-between bg-cabin-bg overflow-y-auto cabin-scroll">
          <div className="space-y-3">
            <div className="p-4 rounded-card bg-cabin-surface border border-cabin-line space-y-2.5">
              <div className="flex items-center gap-2 text-status-success font-semibold text-[14px]">
                <Zap className="w-4 h-4 fill-current" />
                <span>{t.chargingTitle}</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-cabin-bg overflow-hidden">
                <div className="h-full w-[62%] bg-status-success rounded-full" />
              </div>
            </div>

            <div className="text-[12px] font-semibold uppercase tracking-wider text-text-secondary">
              {t.whileYouCharge}
            </div>

            <button
              type="button"
              onClick={() => arriveAtChambord()}
              className="w-full p-3.5 rounded-card bg-cabin-surface border border-cabin-line text-left space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border border-renault-yellow text-renault-yellow">
                  {t.journeysPick}
                </span>
                <Footprints className="w-4 h-4 text-text-secondary" />
              </div>
              <div className="text-[15px] font-semibold text-white">{t.chargeSuggestion1Title}</div>
              <div className="text-[12px] text-text-secondary">{t.chargeSuggestion1Sub}</div>
            </button>

            <div className="w-full p-3.5 rounded-card bg-cabin-surface border border-partner-label/50 text-left space-y-1">
              <div className="flex items-center justify-between">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border border-partner-label text-partner-label">
                  {t.partnerOffer}
                </span>
                <Footprints className="w-4 h-4 text-text-secondary" />
              </div>
              <div className="text-[15px] font-semibold text-white">{t.chargeSuggestion2Title}</div>
              <div className="text-[12px] text-text-secondary">{t.chargeSuggestion2Sub}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => arriveAtChambord()}
            className="w-full h-12 rounded-btn bg-renault-yellow text-black font-semibold text-[15px]"
          >
            {t.continueToChambord}
          </button>
        </div>
      );
    }

    if (screen === 'arrival') {
      return (
        <div className="w-full h-full p-4 flex flex-col justify-center gap-4 bg-cabin-bg overflow-y-auto cabin-scroll">
          {arrivalPhase !== 'stamped' ? (
            <>
              <div className="p-4 rounded-card bg-cabin-surface border border-cabin-line flex flex-col items-center text-center gap-2.5">
                <ChateauLineArt size={52} className="text-renault-yellow" />
                <div className="text-[17px] font-semibold text-white">{t.arrivedAt}</div>
                <div className="text-[13px] text-text-secondary">{t.stampUnlockCaption}</div>
              </div>
              <div className="p-3.5 rounded-card bg-cabin-surface border border-cabin-line space-y-2">
                <div className="flex justify-between text-[13px]">
                  <span className="text-text-secondary">Dwell</span>
                  <span className="text-white font-semibold">{Math.round(dwellProgress * 100)} %</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-cabin-bg overflow-hidden">
                  <div
                    className="h-full bg-renault-yellow rounded-full"
                    style={{ width: `${Math.round(dwellProgress * 100)}%` }}
                  />
                </div>
              </div>
              {arrivalPhase === 'arrived' && (
                <button
                  type="button"
                  onClick={() => completeDwell()}
                  className="w-full h-12 rounded-btn bg-renault-yellow text-black font-semibold text-[15px]"
                >
                  {t.completeDwell}
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center text-center gap-3">
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { scale: 0.65, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <StampBadge ringText="CHAMBORD · LOIRE · 2027" collected size={120} highlight />
              </motion.div>
              <div className="space-y-1">
                <div className="text-[20px] font-semibold text-white">{t.stampCollected}</div>
                <div className="text-[13px] text-text-secondary">{t.loireProgress}</div>
                {arm === 'B' && (
                  <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-renault-yellow text-black text-[13px] font-bold">
                    {t.renaultCreditBonus}
                  </span>
                )}
              </div>
              <div className="w-full p-3 rounded-btn bg-cabin-surface border border-partner-label/60 text-left space-y-1">
                <div className="text-[10px] font-bold uppercase text-partner-label">{t.partnerOffer}</div>
                <div className="text-[13px] font-semibold text-white">Crêperie du Parc · −10 %</div>
                <div className="flex items-center justify-between text-[12px] text-text-secondary">
                  <span>{t.partnerOfferShowCounter}</span>
                  <span className="font-mono font-bold text-white">JRN-4F7K</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('passport')}
                className="w-full h-11 rounded-btn bg-renault-yellow text-black font-semibold text-[14px]"
              >
                {t.seeFamilyPassport}
              </button>
            </div>
          )}
        </div>
      );
    }

    if (screen === 'passport') {
      return (
        <div className="w-full h-full p-3.5 flex flex-col gap-3 bg-cabin-bg overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[17px] font-semibold text-white">{t.familyPassport}</div>
              <div className="text-[12px] text-text-secondary">
                {totalCollected} {t.stampsWord}
                {arm === 'B' ? ` · €${creditEuros}` : ''}
              </div>
            </div>
            <div className="flex gap-1 bg-cabin-surface p-0.5 rounded-full border border-cabin-line text-[12px]">
              <button
                type="button"
                onClick={() => setPassportTab('loire')}
                className={`px-2.5 py-1 rounded-full font-semibold ${
                  passportTab === 'loire' ? 'bg-renault-yellow text-black' : 'text-text-secondary'
                }`}
              >
                {t.tabLoire}
              </button>
              <button
                type="button"
                onClick={() => setPassportTab('normandy')}
                className={`px-2.5 py-1 rounded-full font-semibold ${
                  passportTab === 'normandy' ? 'bg-renault-yellow text-black' : 'text-text-secondary'
                }`}
              >
                {t.tabNormandy}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto cabin-scroll grid grid-cols-3 gap-2 pr-0.5">
            {visibleStamps.map((st) => {
              const isNew = st.id === newlyCollectedStampId && st.collected;
              return (
                <div
                  key={st.id}
                  className={`p-2 rounded-btn bg-cabin-surface border flex flex-col items-center gap-1.5 ${
                    isNew ? 'border-renault-yellow bg-renault-yellow-soft' : 'border-cabin-line'
                  }`}
                >
                  <StampBadge ringText={st.ringText} collected={st.collected} size={58} highlight={isNew} />
                  <span
                    className={`text-[11px] font-medium text-center truncate w-full ${
                      st.collected ? 'text-white' : 'text-text-tertiary'
                    }`}
                  >
                    {lang === 'fr' ? st.nameFr : st.nameEn}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Default: Mobile Home
    return (
      <div className="w-full h-full flex flex-col bg-cabin-bg overflow-y-auto cabin-scroll">
        {/* Mini dark Google Maps preview */}
        <div className="h-[155px] relative border-b border-cabin-line shrink-0">
          <JourneyMap mode="paris" badgePosition="bottom-left" />
        </div>

        <div className="p-3.5 space-y-3">
          <div>
            <div className="text-[12px] text-text-secondary">{t.greeting}</div>
            <h1 className="text-[19px] font-semibold text-white">{t.whereToToday}</h1>
          </div>

          {/* Voice + input */}
          <div className="p-3 rounded-card bg-cabin-surface border border-cabin-line space-y-2.5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => submitPlan()}
                className="w-12 h-12 rounded-full bg-renault-yellow text-black flex items-center justify-center shrink-0"
                aria-label="Speak"
              >
                <Mic className="w-6 h-6" />
              </button>
              <span className="text-[12px] text-text-secondary italic leading-snug">
                {t.promptPlaceholder}
              </span>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitPlan();
              }}
              className="flex gap-1.5"
            >
              <input
                type="text"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder={lang === 'fr' ? 'Planifie la Loire...' : 'Plan the Loire...'}
                className="flex-1 h-9 px-3 rounded-btn bg-cabin-bg border border-cabin-line text-[13px] text-white placeholder:text-text-tertiary"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-btn bg-renault-yellow text-black flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Passengers */}
          <div className="flex flex-wrap gap-1.5">
            {family.members.map((m) => {
              const sel = selectedMembers.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMember(m.id)}
                  className={`h-7 px-2.5 rounded-full text-[12px] font-medium border ${
                    sel
                      ? 'bg-renault-yellow-soft border-renault-yellow text-white'
                      : 'bg-cabin-surface border-cabin-line text-text-secondary'
                  }`}
                >
                  {m.name}
                  {m.age ? ` ${m.age}` : ''}
                </button>
              );
            })}
          </div>

          {/* Ready-made journeys */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              {t.readyMadeTitle}
            </div>
            {readyMadeJourneys.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => selectReadyMade(j.region)}
                className="w-full px-3 py-2 rounded-btn bg-cabin-surface border border-cabin-line flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-renault-yellow" />
                  <span className="text-[13px] font-semibold text-white">
                    {lang === 'fr' ? j.titleFr : j.titleEn}
                  </span>
                </div>
                <span className="text-[12px] text-text-secondary">
                  {lang === 'fr' ? j.durationFr : j.durationEn}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-page-bg">
      {/* Smartphone canvas */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        <div className="flex items-center gap-8 max-h-full">
          {/* Phone Device Frame */}
          <div className="car-bezel rounded-[44px] p-3.5 w-[356px] h-[710px] max-h-[calc(100vh-135px)] flex flex-col">
            <div className="car-screen relative flex-1 bg-cabin-bg text-white rounded-[32px] overflow-hidden flex flex-col border border-cabin-line select-none">
              {/* iOS-style status bar + dynamic island */}
              <div className="h-10 px-5 pt-1.5 bg-renault-black flex items-center justify-between text-[12px] font-semibold shrink-0 relative z-30">
                <span>{clock}</span>
                <div className="w-24 h-5 rounded-full bg-black border border-white/10" />
                <div className="flex items-center gap-1.5 text-text-secondary">
                  <Signal className="w-3.5 h-3.5" />
                  <Wifi className="w-3.5 h-3.5" />
                  <Battery className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* My Renault Bluetooth Companion Header */}
              <div className="px-3.5 py-2 bg-renault-black/95 border-b border-cabin-line flex items-center justify-between shrink-0 z-30">
                <div className="flex items-center gap-1.5">
                  <DiamondPlaceholder size={16} className="text-white" />
                  <JourneysWordmark className="text-[14px]" />
                </div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cabin-surface border border-cabin-line text-[11px] font-medium text-text-secondary">
                  <Bluetooth className="w-3 h-3 text-status-info" />
                  <span>{t.phoneBluetoothBadge}</span>
                </div>
              </div>

              {/* Main mobile viewport */}
              <div className="relative flex-1 overflow-hidden">
                {renderMobileContent()}

                {/* Drive-state chip */}
                {isMoving && (
                  <div className="absolute top-2.5 right-3 z-30 px-2.5 py-0.5 rounded-full bg-cabin-bg/90 border border-cabin-line text-[11px] font-semibold text-white pointer-events-none">
                    {isHighWorkload ? t.highWorkload : `${t.moving} · ${speed} km/h`}
                  </div>
                )}

                {/* Mobile toast */}
                <AnimatePresence>
                  {carToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-cabin-surface-2 border border-cabin-line text-[12px] font-medium text-white whitespace-nowrap"
                    >
                      {carToast}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Mobile App Tabs (hidden/locked while driving) */}
              {!isMoving && (
                <div className="h-14 bg-renault-black border-t border-cabin-line px-6 flex items-center justify-around shrink-0 z-30">
                  <button
                    type="button"
                    onClick={() => setScreen('home')}
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                      screen === 'home' || screen === 'consent'
                        ? 'text-renault-yellow'
                        : 'text-text-secondary'
                    }`}
                  >
                    <Home className="w-5 h-5" />
                    <span>{lang === 'fr' ? 'Accueil' : 'Home'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('plan_result')}
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                      screen === 'plan_result' || screen === 'charging' || screen === 'arrival'
                        ? 'text-renault-yellow'
                        : 'text-text-secondary'
                    }`}
                  >
                    <MapPin className="w-5 h-5" />
                    <span>{lang === 'fr' ? 'Trajet' : 'Trip'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('passport')}
                    className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
                      screen === 'passport' ? 'text-renault-yellow' : 'text-text-secondary'
                    }`}
                  >
                    <Award className="w-5 h-5" />
                    <span>{loireCollected}/12</span>
                  </button>
                </div>
              )}

              {/* Home indicator */}
              <div className="h-4 bg-renault-black flex items-center justify-center shrink-0">
                <div className="w-28 h-1 rounded-full bg-white/30" />
              </div>
            </div>
          </div>

          {/* Context explainer card beside phone */}
          <div className="max-w-[300px] space-y-4 hidden xl:block">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-renault-black text-white text-xs font-semibold">
              <Bluetooth className="w-3.5 h-3.5 text-renault-yellow" />
              <span>{lang === 'fr' ? 'Rétrocompatibilité parc Renault' : 'Legacy Renault fleet'}</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-page-ink">
              {lang === 'fr'
                ? 'Journeys dans chaque Renault, même sans openR link'
                : 'Journeys in every Renault — even without openR link'}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {lang === 'fr'
                ? 'Les propriétaires de modèles plus anciens utilisent la même expérience via My Renault sur smartphone : planification à l’arrêt, histoires et quiz diffusés via le Bluetooth de la voiture, et tampons synchronisés dans le Passeport Famille.'
                : 'Drivers of older Renault models get the same experience via the My Renault app: plan while parked, stream stories and quizzes through car Bluetooth, and earn synced Family Passport stamps.'}
            </p>
            <div className="p-3.5 rounded-card bg-page-card border border-black/10 space-y-2 text-xs text-neutral-700">
              <div className="font-semibold text-page-ink">
                {lang === 'fr' ? 'Mêmes règles de sécurité :' : 'Same safety rules:'}
              </div>
              <ul className="space-y-1 list-disc list-inside text-neutral-600">
                <li>
                  {lang === 'fr'
                    ? 'Écran verrouillé dès que le véhicule roule'
                    : 'Touch screen locked while moving'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Intégration Google Maps + pause navigation'
                    : 'Google Maps integration + nav pause'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Audio mains libres sur les haut-parleurs de la voiture'
                    : 'Hands-free audio over car speakers'}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-[13px] text-neutral-500 font-medium">{t.phoneCaption}</p>
      </main>

      {/* Shared Demo Control Panel */}
      <DemoControlPanel
        onStartGuided={() => jumpToMoment('plan')}
        onStopGuided={() => {}}
        onSkipGuided={() => setScreen('home')}
      />
    </div>
  );
};
