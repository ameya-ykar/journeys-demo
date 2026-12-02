import { create } from 'zustand';
import { initialStops, extraStopPool, type TripStop } from '../data/route';
import {
  initialLoireStamps,
  initialNormandyStamps,
  type StampItem,
} from '../data/passport';
import { stories, quiz } from '../data/content';
import type { Lang } from '../i18n';
import { getTranslations } from '../i18n';
import { speakText, stopSpeech, pauseSpeech, resumeSpeech } from '../utils/speech';

export type DriveState = 'PARKED' | 'MOVING' | 'HIGH_WORKLOAD';
export type CarScreen =
  | 'consent'
  | 'home'
  | 'planning'
  | 'plan_result'
  | 'driving'
  | 'charging'
  | 'arrival'
  | 'passport'
  | 'end_card';

export type ActiveApp = 'journeys' | 'maps';
export type AudioMode = 'idle' | 'story' | 'quiz';
export type QuizStatus = 'listening' | 'retry' | 'correct' | 'revealed';
export type ArrivalPhase = 'arrived' | 'dwelling' | 'stamped';
export type GuidedMoment = 'plan' | 'quiz' | 'charging' | 'stamp' | null;

const CONSENT_KEY = 'journeys_demo_consent_v1';

function readConsentFlag(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeConsentFlag(val: boolean) {
  try {
    if (val) {
      window.localStorage.setItem(CONSENT_KEY, 'true');
    } else {
      window.localStorage.removeItem(CONSENT_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

let toastTimer: number | null = null;
let navPromptTimer: number | null = null;
let resumeAudioTimer: number | null = null;
let dwellTimer: number | null = null;

function clearAllStoreTimers() {
  if (toastTimer) window.clearTimeout(toastTimer);
  if (navPromptTimer) window.clearTimeout(navPromptTimer);
  if (resumeAudioTimer) window.clearTimeout(resumeAudioTimer);
  if (dwellTimer) window.clearInterval(dwellTimer);
  toastTimer = null;
  navPromptTimer = null;
  resumeAudioTimer = null;
  dwellTimer = null;
}

export interface DemoState {
  lang: Lang;
  arm: 'A' | 'B';
  consentAccepted: boolean;
  activeApp: ActiveApp;
  driveState: DriveState;
  speed: number;
  clock: string;
  soc: number;
  rangeKm: number;
  screen: CarScreen;
  selectedMembers: string[];
  hasGuest: boolean;
  promptText: string;
  planErrorMode: boolean;
  planNotice: string | null;
  stops: TripStop[];
  highlightedStopId: string | null;
  tripActive: boolean;
  carProgress: number;
  navBannerVisible: boolean;
  audioMode: AudioMode;
  currentStoryIndex: number;
  storyProgress: number;
  storyPausedForNav: boolean;
  quizIndex: number;
  quizStatus: QuizStatus;
  quizCountdown: number;
  quizSelectedOption: number | null;
  familyScore: number;
  arrivalPhase: ArrivalPhase;
  dwellProgress: number;
  stamps: StampItem[];
  newlyCollectedStampId: string | null;
  creditEuros: number;
  partnerVisitsWeek: number;
  partnerVisitsMonth: number;
  partnerToastVisible: boolean;
  narrationText: string;
  speechEnabled: boolean;
  micListening: boolean;
  carToast: string | null;
  guidedDemoRunning: boolean;
  guidedDemoElapsed: number;
  guidedDemoMoment: GuidedMoment;

  // Actions
  setLang: (lang: Lang) => void;
  setArm: (arm: 'A' | 'B') => void;
  acceptConsent: () => void;
  setActiveApp: (app: ActiveApp) => void;
  setDriveState: (state: DriveState, fromGuided?: boolean) => void;
  setSpeed: (speed: number) => void;
  setClock: (clock: string) => void;
  setScreen: (screen: CarScreen) => void;
  toggleMember: (id: string) => void;
  toggleGuest: () => void;
  setPromptText: (text: string) => void;
  setPlanErrorMode: (val: boolean) => void;
  submitPlan: (text?: string, fromGuided?: boolean) => void;
  selectReadyMade: (region: 'loire' | 'normandy' | 'champagne') => void;
  removeStop: (id: string) => void;
  addExtraStop: () => void;
  reorderStop: (fromIndex: number, toIndex: number) => void;
  setHighlightedStopId: (id: string | null) => void;
  startJourney: (fromGuided?: boolean) => void;
  setCarProgress: (p: number) => void;
  startStory: (index?: number) => void;
  setStoryProgress: (p: number) => void;
  startQuiz: (index?: number) => void;
  tickQuizCountdown: () => void;
  answerQuiz: (type: 'castle' | 'bridge' | 'two_kids' | 'silence') => void;
  triggerNavPrompt: (durationMs?: number, fromGuided?: boolean) => void;
  endNavPrompt: (fromGuided?: boolean) => void;
  goToCharging: (fromGuided?: boolean) => void;
  arriveAtChambord: (fromGuided?: boolean) => void;
  completeDwell: (fromGuided?: boolean) => void;
  setSpeechEnabled: (enabled: boolean) => void;
  setMicListening: (val: boolean) => void;
  showCarToast: (msg: string) => void;
  setPartnerToastVisible: (val: boolean) => void;
  setGuidedDemoState: (running: boolean, elapsed?: number, moment?: GuidedMoment) => void;
  pauseGuidedIfRunning: () => void;
  jumpToMoment: (moment: 'plan' | 'quiz' | 'charging' | 'stamp') => void;
  resetDemo: () => void;
}

const initialConsent = typeof window !== 'undefined' ? readConsentFlag() : false;

export const useDemoStore = create<DemoState>((set, get) => ({
  lang: 'en',
  arm: 'B',
  consentAccepted: initialConsent,
  activeApp: 'journeys',
  driveState: 'PARKED',
  speed: 92,
  clock: '09:40',
  soc: 78,
  rangeKm: 312,
  screen: initialConsent ? 'home' : 'consent',
  selectedMembers: ['claire', 'marc', 'lea', 'tom'],
  hasGuest: false,
  promptText: '',
  planErrorMode: false,
  planNotice: null,
  stops: initialStops,
  highlightedStopId: null,
  tripActive: false,
  carProgress: 0,
  navBannerVisible: false,
  audioMode: 'idle',
  currentStoryIndex: 0,
  storyProgress: 0,
  storyPausedForNav: false,
  quizIndex: 0,
  quizStatus: 'listening',
  quizCountdown: 8,
  quizSelectedOption: null,
  familyScore: 1,
  arrivalPhase: 'arrived',
  dwellProgress: 0,
  stamps: [...initialLoireStamps, ...initialNormandyStamps],
  newlyCollectedStampId: null,
  creditEuros: 13,
  partnerVisitsWeek: 14,
  partnerVisitsMonth: 47,
  partnerToastVisible: false,
  narrationText: '',
  speechEnabled: true,
  micListening: false,
  carToast: null,
  guidedDemoRunning: false,
  guidedDemoElapsed: 0,
  guidedDemoMoment: null,

  setLang: (lang) => set({ lang }),

  setArm: (arm) => set({ arm }),

  acceptConsent: () => {
    writeConsentFlag(true);
    set({ consentAccepted: true, screen: 'home' });
  },

  setActiveApp: (activeApp) => set({ activeApp }),

  pauseGuidedIfRunning: () => {
    if (get().guidedDemoRunning) {
      set({ guidedDemoRunning: false });
    }
  },

  showCarToast: (msg) => {
    if (toastTimer) window.clearTimeout(toastTimer);
    set({ carToast: msg });
    toastTimer = window.setTimeout(() => {
      set({ carToast: null });
    }, 2000);
  },

  setDriveState: (nextState, fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    const prev = get().driveState;
    if (nextState === 'HIGH_WORKLOAD') {
      pauseSpeech();
      set({
        driveState: 'HIGH_WORKLOAD',
        navBannerVisible: true,
        storyPausedForNav: true,
        screen: 'driving',
        tripActive: true,
      });
    } else if (nextState === 'MOVING') {
      if (prev === 'HIGH_WORKLOAD') {
        set({ driveState: 'MOVING', navBannerVisible: false });
        if (resumeAudioTimer) window.clearTimeout(resumeAudioTimer);
        resumeAudioTimer = window.setTimeout(() => {
          resumeSpeech();
          set({ storyPausedForNav: false });
        }, 2000);
      } else {
        set({
          driveState: 'MOVING',
          screen: 'driving',
          tripActive: true,
          storyPausedForNav: false,
        });
      }
    } else {
      // PARKED
      stopSpeech();
      set({
        driveState: 'PARKED',
        storyPausedForNav: false,
        navBannerVisible: false,
      });
    }
  },

  setSpeed: (speed) => {
    get().pauseGuidedIfRunning();
    set({ speed });
  },

  setClock: (clock) => set({ clock }),

  setScreen: (screen) => set({ screen }),

  toggleMember: (id) => {
    if (id === 'claire') return; // driver cannot be removed
    const current = get().selectedMembers;
    if (current.includes(id)) {
      set({ selectedMembers: current.filter((m) => m !== id) });
    } else {
      set({ selectedMembers: [...current, id] });
    }
  },

  toggleGuest: () => set((s) => ({ hasGuest: !s.hasGuest })),

  setPromptText: (promptText) => set({ promptText }),

  setPlanErrorMode: (planErrorMode) => set({ planErrorMode }),

  submitPlan: (overrideText, fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    const state = get();
    const t = getTranslations(state.lang);

    if (state.driveState !== 'PARKED') {
      state.showCarToast(t.availableWhenParked);
      return;
    }

    const text = (overrideText ?? state.promptText).trim();
    if (state.planErrorMode) {
      set({ planNotice: t.planFallbackError });
      return;
    }

    const effectiveText =
      text ||
      (state.lang === 'fr'
        ? 'Planifie la Loire avec deux enfants et une recharge.'
        : 'Plan the Loire with two kids and a charging stop.');

    // If custom text doesn't mention Loire/Chambord/castle/château (and isn't empty)
    const lower = effectiveText.toLowerCase();
    const isLoire =
      lower.includes('loire') ||
      lower.includes('chambord') ||
      lower.includes('castle') ||
      lower.includes('château') ||
      lower.includes('chateau');

    if (text && !isLoire) {
      set({ planNotice: t.planFallbackKnown });
      return;
    }

    set({
      promptText: effectiveText,
      planNotice: null,
      screen: 'planning',
      activeApp: 'journeys',
    });

    window.setTimeout(() => {
      if (get().screen === 'planning') {
        set({ screen: 'plan_result' });
      }
    }, 2500);
  },

  selectReadyMade: (_region) => {
    const state = get();
    const t = getTranslations(state.lang);
    if (state.driveState !== 'PARKED') {
      state.showCarToast(t.availableWhenParked);
      return;
    }
    const defaultPrompt =
      state.lang === 'fr'
        ? 'Planifie la Loire avec deux enfants et une recharge.'
        : 'Plan the Loire with two kids and a charging stop.';
    set({
      promptText: defaultPrompt,
      planNotice: null,
      screen: 'planning',
    });
    window.setTimeout(() => {
      if (get().screen === 'planning') {
        set({ screen: 'plan_result' });
      }
    }, 2200);
  },

  removeStop: (id) => {
    const state = get();
    const t = getTranslations(state.lang);
    if (state.driveState !== 'PARKED') {
      state.showCarToast(t.availableWhenParked);
      return;
    }
    const filtered = state.stops
      .filter((s) => s.id !== id)
      .map((s, idx) => ({ ...s, n: idx + 1 }));
    set({ stops: filtered });
  },

  addExtraStop: () => {
    const state = get();
    const t = getTranslations(state.lang);
    if (state.driveState !== 'PARKED') {
      state.showCarToast(t.availableWhenParked);
      return;
    }
    if (state.stops.some((s) => s.id === extraStopPool.id)) {
      state.showCarToast(state.lang === 'fr' ? 'Étape déjà ajoutée.' : 'Stop already added.');
      return;
    }
    const next = [...state.stops, { ...extraStopPool, n: state.stops.length + 1 }];
    set({ stops: next });
  },

  reorderStop: (fromIndex, toIndex) => {
    const state = get();
    if (state.driveState !== 'PARKED') return;
    if (toIndex < 0 || toIndex >= state.stops.length) return;
    const copy = [...state.stops];
    const [moved] = copy.splice(fromIndex, 1);
    copy.splice(toIndex, 0, moved);
    set({ stops: copy.map((s, idx) => ({ ...s, n: idx + 1 })) });
  },

  setHighlightedStopId: (highlightedStopId) => set({ highlightedStopId }),

  startJourney: (fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    set({
      driveState: 'MOVING',
      speed: 92,
      clock: '11:30',
      screen: 'driving',
      tripActive: true,
      activeApp: 'journeys',
      carProgress: 0.12,
      navBannerVisible: true,
      audioMode: 'story',
      currentStoryIndex: 0,
      storyProgress: 0.05,
      storyPausedForNav: false,
    });
    const st = get();
    const story = stories[0];
    const text = st.lang === 'fr' ? story.fr : story.en;
    set({ narrationText: text });
    speakText(text, st.lang, st.speechEnabled);
  },

  setCarProgress: (carProgress) => set({ carProgress }),

  startStory: (index = 0) => {
    const st = get();
    const story = stories[index] ?? stories[0];
    const text = st.lang === 'fr' ? story.fr : story.en;
    set({
      audioMode: 'story',
      currentStoryIndex: index,
      storyProgress: 0.05,
      storyPausedForNav: false,
      narrationText: text,
    });
    speakText(text, st.lang, st.speechEnabled);
  },

  setStoryProgress: (storyProgress) => set({ storyProgress }),

  startQuiz: (index = 0) => {
    const st = get();
    const q = quiz[index] ?? quiz[0];
    const line = st.lang === 'fr' ? q.q_fr : q.q_en;
    set({
      audioMode: 'quiz',
      quizIndex: index,
      quizStatus: 'listening',
      quizCountdown: 8,
      quizSelectedOption: null,
      micListening: true,
      narrationText: line,
    });
    speakText(line, st.lang, st.speechEnabled);
  },

  tickQuizCountdown: () => {
    const st = get();
    if (st.audioMode !== 'quiz' || (st.quizStatus !== 'listening' && st.quizStatus !== 'retry')) {
      return;
    }
    if (st.driveState === 'HIGH_WORKLOAD') return;
    if (st.quizCountdown > 0) {
      set({ quizCountdown: st.quizCountdown - 1 });
    }
  },

  answerQuiz: (type) => {
    const st = get();
    if (st.audioMode !== 'quiz') return;
    const t = getTranslations(st.lang);
    const q = quiz[st.quizIndex] ?? quiz[0];
    const options = st.lang === 'fr' ? q.options_fr : q.options_en;

    if (type === 'castle') {
      const nextScore = st.familyScore + 1;
      const line = `${t.quizCorrectVoice} ${nextScore}`;
      set({
        quizStatus: 'correct',
        quizSelectedOption: 0,
        familyScore: nextScore,
        micListening: false,
        narrationText: line,
      });
      speakText(line, st.lang, st.speechEnabled);
    } else if (type === 'bridge') {
      const line = `${t.quizSilenceVoice} ${options[q.answer]}`;
      set({
        quizStatus: 'revealed',
        quizSelectedOption: 1,
        micListening: false,
        narrationText: line,
      });
      speakText(line, st.lang, st.speechEnabled);
    } else if (type === 'two_kids') {
      const line = t.quizRetryVoice;
      set({
        quizStatus: 'retry',
        quizCountdown: 8,
        micListening: true,
        narrationText: line,
      });
      speakText(line, st.lang, st.speechEnabled);
    } else if (type === 'silence') {
      const line = `${t.quizSilenceVoice} ${options[q.answer]}`;
      set({
        quizStatus: 'revealed',
        quizSelectedOption: null,
        micListening: false,
        narrationText: line,
      });
      speakText(line, st.lang, st.speechEnabled);
    }
  },

  triggerNavPrompt: (durationMs = 3000, fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    if (navPromptTimer) window.clearTimeout(navPromptTimer);
    if (resumeAudioTimer) window.clearTimeout(resumeAudioTimer);
    pauseSpeech();
    set({
      driveState: 'HIGH_WORKLOAD',
      navBannerVisible: true,
      storyPausedForNav: true,
      screen: 'driving',
      tripActive: true,
    });
    navPromptTimer = window.setTimeout(() => {
      get().endNavPrompt(fromGuided);
    }, durationMs);
  },

  endNavPrompt: (fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    if (navPromptTimer) window.clearTimeout(navPromptTimer);
    navPromptTimer = null;
    if (get().driveState !== 'HIGH_WORKLOAD') return;
    set({ driveState: 'MOVING', navBannerVisible: false });
    if (resumeAudioTimer) window.clearTimeout(resumeAudioTimer);
    resumeAudioTimer = window.setTimeout(() => {
      resumeSpeech();
      set({ storyPausedForNav: false });
    }, 2000);
  },

  goToCharging: (fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    stopSpeech();
    set({
      driveState: 'PARKED',
      clock: '12:15',
      soc: 14,
      rangeKm: 56,
      screen: 'charging',
      tripActive: true,
      activeApp: 'journeys',
      micListening: false,
      carProgress: 0.96,
    });
  },

  arriveAtChambord: (fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    stopSpeech();
    if (dwellTimer) window.clearInterval(dwellTimer);
    set({
      driveState: 'PARKED',
      clock: '12:20',
      soc: 80,
      rangeKm: 320,
      screen: 'arrival',
      arrivalPhase: 'arrived',
      dwellProgress: 0,
      tripActive: true,
      activeApp: 'journeys',
      micListening: false,
      carProgress: 1,
    });
  },

  completeDwell: (fromGuided = false) => {
    if (!fromGuided) get().pauseGuidedIfRunning();
    if (dwellTimer) window.clearInterval(dwellTimer);
    set({
      driveState: 'PARKED',
      screen: 'arrival',
      arrivalPhase: 'dwelling',
      dwellProgress: 0,
    });

    const start = Date.now();
    const duration = 3000;
    dwellTimer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(1, elapsed / duration);
      set({ dwellProgress: pct });
      if (pct >= 1) {
        if (dwellTimer) window.clearInterval(dwellTimer);
        dwellTimer = null;
        const st = get();
        const alreadyCollected = st.stamps.find((s) => s.id === 'chambord')?.collected;
        const nextStamps = st.stamps.map((s) =>
          s.id === 'chambord' ? { ...s, collected: true, dateCollected: '2026-12-02' } : s
        );
        set({
          arrivalPhase: 'stamped',
          stamps: nextStamps,
          newlyCollectedStampId: 'chambord',
          creditEuros: alreadyCollected ? st.creditEuros : st.creditEuros + 1,
          partnerVisitsWeek: alreadyCollected ? st.partnerVisitsWeek : st.partnerVisitsWeek + 1,
          partnerVisitsMonth: alreadyCollected ? st.partnerVisitsMonth : st.partnerVisitsMonth + 1,
        });
      }
    }, 60);
  },

  setSpeechEnabled: (speechEnabled) => {
    if (!speechEnabled) stopSpeech();
    set({ speechEnabled });
  },

  setMicListening: (micListening) => set({ micListening }),

  setPartnerToastVisible: (partnerToastVisible) => set({ partnerToastVisible }),

  setGuidedDemoState: (guidedDemoRunning, elapsed, moment) =>
    set((s) => ({
      guidedDemoRunning,
      guidedDemoElapsed: elapsed !== undefined ? elapsed : s.guidedDemoElapsed,
      guidedDemoMoment: moment !== undefined ? moment : s.guidedDemoMoment,
    })),

  jumpToMoment: (moment) => {
    clearAllStoreTimers();
    stopSpeech();
    const st = get();
    set({ guidedDemoRunning: false, guidedDemoMoment: moment, partnerToastVisible: false });

    if (moment === 'plan') {
      writeConsentFlag(true);
      set({
        consentAccepted: true,
        driveState: 'PARKED',
        clock: '09:40',
        soc: 78,
        rangeKm: 312,
        screen: 'plan_result',
        activeApp: 'journeys',
        promptText:
          st.lang === 'fr'
            ? 'Planifie la Loire avec deux enfants et une recharge.'
            : 'Plan the Loire with two kids and a charging stop.',
        tripActive: false,
      });
    } else if (moment === 'quiz') {
      writeConsentFlag(true);
      set({
        consentAccepted: true,
        driveState: 'MOVING',
        speed: 92,
        clock: '11:30',
        soc: 42,
        rangeKm: 168,
        screen: 'driving',
        activeApp: 'journeys',
        tripActive: true,
        carProgress: 0.72,
        navBannerVisible: false,
        storyPausedForNav: false,
      });
      get().startQuiz(0);
    } else if (moment === 'charging') {
      writeConsentFlag(true);
      set({ consentAccepted: true });
      get().goToCharging(true);
    } else if (moment === 'stamp') {
      writeConsentFlag(true);
      set({ consentAccepted: true });
      get().arriveAtChambord(true);
      get().completeDwell(true);
    }
  },

  resetDemo: () => {
    clearAllStoreTimers();
    stopSpeech();
    writeConsentFlag(false);
    set({
      consentAccepted: false,
      activeApp: 'journeys',
      driveState: 'PARKED',
      speed: 92,
      clock: '09:40',
      soc: 78,
      rangeKm: 312,
      screen: 'consent',
      selectedMembers: ['claire', 'marc', 'lea', 'tom'],
      hasGuest: false,
      promptText: '',
      planErrorMode: false,
      planNotice: null,
      stops: initialStops,
      highlightedStopId: null,
      tripActive: false,
      carProgress: 0,
      navBannerVisible: false,
      audioMode: 'idle',
      currentStoryIndex: 0,
      storyProgress: 0,
      storyPausedForNav: false,
      quizIndex: 0,
      quizStatus: 'listening',
      quizCountdown: 8,
      quizSelectedOption: null,
      familyScore: 1,
      arrivalPhase: 'arrived',
      dwellProgress: 0,
      stamps: [...initialLoireStamps, ...initialNormandyStamps],
      newlyCollectedStampId: null,
      creditEuros: 13,
      partnerVisitsWeek: 14,
      partnerVisitsMonth: 47,
      partnerToastVisible: false,
      narrationText: '',
      micListening: false,
      carToast: null,
      guidedDemoRunning: false,
      guidedDemoElapsed: 0,
      guidedDemoMoment: null,
    });
  },
}));
