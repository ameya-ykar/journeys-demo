import React from 'react';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
  Navigation,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useDemoStore, type DriveState } from '../store/demoStore';
import { getTranslations } from '../i18n';

interface DemoControlPanelProps {
  onStartGuided: () => void;
  onStopGuided: () => void;
  onSkipGuided: () => void;
}

export const DemoControlPanel: React.FC<DemoControlPanelProps> = ({
  onStartGuided,
  onStopGuided,
  onSkipGuided,
}) => {
  const lang = useDemoStore((s) => s.lang);
  const driveState = useDemoStore((s) => s.driveState);
  const setDriveState = useDemoStore((s) => s.setDriveState);
  const speed = useDemoStore((s) => s.speed);
  const setSpeed = useDemoStore((s) => s.setSpeed);
  const triggerNavPrompt = useDemoStore((s) => s.triggerNavPrompt);
  const endNavPrompt = useDemoStore((s) => s.endNavPrompt);
  const audioMode = useDemoStore((s) => s.audioMode);
  const quizStatus = useDemoStore((s) => s.quizStatus);
  const answerQuiz = useDemoStore((s) => s.answerQuiz);
  const arriveAtChambord = useDemoStore((s) => s.arriveAtChambord);
  const completeDwell = useDemoStore((s) => s.completeDwell);
  const planErrorMode = useDemoStore((s) => s.planErrorMode);
  const setPlanErrorMode = useDemoStore((s) => s.setPlanErrorMode);
  const arm = useDemoStore((s) => s.arm);
  const setArm = useDemoStore((s) => s.setArm);
  const narrationText = useDemoStore((s) => s.narrationText);
  const speechEnabled = useDemoStore((s) => s.speechEnabled);
  const setSpeechEnabled = useDemoStore((s) => s.setSpeechEnabled);
  const resetDemo = useDemoStore((s) => s.resetDemo);
  const guidedDemoRunning = useDemoStore((s) => s.guidedDemoRunning);
  const guidedDemoElapsed = useDemoStore((s) => s.guidedDemoElapsed);
  const guidedDemoMoment = useDemoStore((s) => s.guidedDemoMoment);
  const jumpToMoment = useDemoStore((s) => s.jumpToMoment);

  const t = getTranslations(lang);

  const quizButtonsEnabled =
    audioMode === 'quiz' &&
    driveState === 'MOVING' &&
    (quizStatus === 'listening' || quizStatus === 'retry');

  const moments = [
    { id: 'plan' as const, label: t.moment940, caption: t.caption940 },
    { id: 'quiz' as const, label: t.moment1130, caption: t.caption1130 },
    { id: 'charging' as const, label: t.moment1215, caption: t.caption1215 },
    { id: 'stamp' as const, label: t.moment1220, caption: t.caption1220 },
  ];

  const activeMomentCaption = moments.find((m) => m.id === guidedDemoMoment)?.caption;

  return (
    <aside className="control-panel w-[360px] shrink-0 bg-page-card border-l border-black/10 h-full overflow-y-auto panel-scroll p-5 flex flex-col gap-5 text-page-ink">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold tracking-tight">{t.demoControls}</h2>
        <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-500 bg-page-bg px-2.5 py-1 rounded-full">
          v1 MVP
        </span>
      </div>

      {/* A. Guided demo */}
      <section className="space-y-2.5 pb-4 border-b border-black/10">
        <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
          {t.secGuided}
        </h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={guidedDemoRunning ? onStopGuided : onStartGuided}
            className="flex-1 h-11 px-4 rounded-btn bg-renault-black text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
          >
            {guidedDemoRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{guidedDemoRunning ? t.pauseSaturday : t.playSaturday}</span>
          </button>
          {guidedDemoRunning && (
            <button
              type="button"
              onClick={onSkipGuided}
              className="h-11 px-3 rounded-btn border border-black/15 text-sm font-semibold hover:bg-page-bg flex items-center gap-1"
              title={t.skipDemo}
            >
              <SkipForward className="w-4 h-4" />
              <span>{t.skipDemo}</span>
            </button>
          )}
        </div>

        {/* Guided progress bar */}
        {guidedDemoRunning && (
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-neutral-200 overflow-hidden">
              <div
                className="h-full bg-renault-black transition-all duration-300"
                style={{ width: `${Math.min(100, (guidedDemoElapsed / 90) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-500 font-medium">
              <span>{Math.floor(guidedDemoElapsed)}s / 90s</span>
              <span>{lang === 'fr' ? 'Cliquer un contrôle met en pause' : 'Any manual control pauses'}</span>
            </div>
          </div>
        )}

        {/* 4 timeline chips */}
        <div className="grid grid-cols-2 gap-1.5">
          {moments.map((m) => {
            const active = guidedDemoMoment === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => jumpToMoment(m.id)}
                className={`px-2.5 py-2 rounded-lg text-left text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-renault-black text-white border-renault-black'
                    : 'bg-page-bg text-page-ink border-transparent hover:border-black/20'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-neutral-600 leading-relaxed min-h-[32px] bg-page-bg rounded-lg px-3 py-2">
          {activeMomentCaption ?? t.caption940}
        </p>
      </section>

      {/* B. Drive state */}
      <section className="space-y-2.5 pb-4 border-b border-black/10">
        <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
          {t.secDriveState}
        </h3>

        <div className="grid grid-cols-3 gap-1 bg-page-bg p-1 rounded-lg">
          {(
            [
              { id: 'PARKED', label: t.stateParked },
              { id: 'MOVING', label: t.stateMoving },
              { id: 'HIGH_WORKLOAD', label: t.stateHighWorkload },
            ] as { id: DriveState; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDriveState(item.id)}
              className={`py-1.5 px-1.5 rounded-md text-xs font-semibold transition-colors ${
                driveState === item.id
                  ? 'bg-renault-black text-white'
                  : 'text-neutral-700 hover:bg-black/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {driveState === 'MOVING' && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-neutral-600">
              <span>{t.speedLabel}</span>
              <span>{speed} km/h</span>
            </div>
            <input
              type="range"
              min={0}
              max={130}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => triggerNavPrompt(3000)}
            className="flex-1 py-2 px-3 rounded-lg border border-black/15 text-xs font-semibold hover:bg-page-bg flex items-center justify-center gap-1.5"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{t.navPromptBtn}</span>
          </button>
          {driveState === 'HIGH_WORKLOAD' && (
            <button
              type="button"
              onClick={() => endNavPrompt()}
              className="py-2 px-3 rounded-lg bg-amber-100 border border-amber-400 text-amber-900 text-xs font-semibold hover:bg-amber-200"
            >
              {t.endNavPromptBtn}
            </button>
          )}
        </div>
      </section>

      {/* C. Simulated passengers */}
      <section className="space-y-2 pb-4 border-b border-black/10">
        <div className="flex items-center justify-between">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
            {t.secPassengers}
          </h3>
          {quizButtonsEnabled && (
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              Quiz live
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            disabled={!quizButtonsEnabled}
            onClick={() => answerQuiz('castle')}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold text-left hover:bg-page-bg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.backSeatCastle}
          </button>
          <button
            type="button"
            disabled={!quizButtonsEnabled}
            onClick={() => answerQuiz('bridge')}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold text-left hover:bg-page-bg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.backSeatBridge}
          </button>
          <button
            type="button"
            disabled={!quizButtonsEnabled}
            onClick={() => answerQuiz('two_kids')}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold text-left hover:bg-page-bg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.twoKidsAtOnce}
          </button>
          <button
            type="button"
            disabled={!quizButtonsEnabled}
            onClick={() => answerQuiz('silence')}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold text-left hover:bg-page-bg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {t.silenceBtn}
          </button>
        </div>
      </section>

      {/* D. Stops */}
      <section className="space-y-2 pb-4 border-b border-black/10">
        <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
          {t.secStops}
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => arriveAtChambord()}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold hover:bg-page-bg flex items-center justify-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.arriveNextStop}</span>
          </button>
          <button
            type="button"
            onClick={() => completeDwell()}
            className="py-2 px-2.5 rounded-lg border border-black/15 text-xs font-semibold hover:bg-page-bg flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t.completeDwell}</span>
          </button>
        </div>
        <label className="flex items-center justify-between gap-2 text-xs text-neutral-700 pt-1 cursor-pointer">
          <span className="flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-neutral-500" />
            {t.simulatePlanFailure}
          </span>
          <input
            type="checkbox"
            checked={planErrorMode}
            onChange={(e) => setPlanErrorMode(e.target.checked)}
            className="accent-black w-4 h-4"
          />
        </label>
      </section>

      {/* E. Pilot arm */}
      <section className="space-y-2 pb-4 border-b border-black/10">
        <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
          {t.secPilotArm}
        </h3>
        <div className="grid grid-cols-2 gap-1 bg-page-bg p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setArm('A')}
            className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors ${
              arm === 'A' ? 'bg-renault-black text-white' : 'text-neutral-700 hover:bg-black/5'
            }`}
          >
            {t.armA}
          </button>
          <button
            type="button"
            onClick={() => setArm('B')}
            className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors ${
              arm === 'B' ? 'bg-renault-black text-white' : 'text-neutral-700 hover:bg-black/5'
            }`}
          >
            {t.armB}
          </button>
        </div>
      </section>

      {/* F. Narration */}
      <section className="space-y-2 pb-4 border-b border-black/10">
        <div className="flex items-center justify-between">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
            {t.secNarration}
          </h3>
          <button
            type="button"
            onClick={() => setSpeechEnabled(!speechEnabled)}
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-md border ${
              speechEnabled
                ? 'bg-renault-yellow text-black border-renault-yellow'
                : 'bg-page-bg text-neutral-600 border-black/10'
            }`}
          >
            {speechEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{speechEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
        <div className="h-24 overflow-y-auto panel-scroll rounded-lg bg-page-bg p-2.5 text-xs text-neutral-700 leading-relaxed border border-black/5">
          {narrationText || <span className="text-neutral-400">{t.noNarrationYet}</span>}
        </div>
      </section>

      {/* G. Reset */}
      <section className="pb-2">
        <button
          type="button"
          onClick={resetDemo}
          className="w-full py-2.5 px-3 rounded-lg border border-black/15 text-xs font-semibold text-neutral-700 hover:bg-page-bg flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.resetDemo}</span>
        </button>
      </section>
    </aside>
  );
};
