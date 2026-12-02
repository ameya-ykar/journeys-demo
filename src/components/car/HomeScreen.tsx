import React from 'react';
import { Mic, Send, Compass, Waves, Mountain, ChevronRight } from 'lucide-react';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';
import { family, readyMadeJourneys } from '../../data/family';
import { JourneyMap } from './JourneyMap';

export const HomeScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const promptText = useDemoStore((s) => s.promptText);
  const setPromptText = useDemoStore((s) => s.setPromptText);
  const submitPlan = useDemoStore((s) => s.submitPlan);
  const selectReadyMade = useDemoStore((s) => s.selectReadyMade);
  const selectedMembers = useDemoStore((s) => s.selectedMembers);
  const toggleMember = useDemoStore((s) => s.toggleMember);
  const hasGuest = useDemoStore((s) => s.hasGuest);
  const toggleGuest = useDemoStore((s) => s.toggleGuest);
  const planNotice = useDemoStore((s) => s.planNotice);
  const micListening = useDemoStore((s) => s.micListening);
  const setMicListening = useDemoStore((s) => s.setMicListening);
  const setScreen = useDemoStore((s) => s.setScreen);

  const t = getTranslations(lang);

  const handleMicClick = () => {
    const SpeechRecognition =
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition ||
      (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition;

    if (SpeechRecognition) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const recognition = new (SpeechRecognition as any)();
        recognition.lang = lang === 'fr' ? 'fr-FR' : 'en-GB';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        setMicListening(true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
          const transcript = event.results?.[0]?.[0]?.transcript ?? '';
          setMicListening(false);
          if (transcript) {
            setPromptText(transcript);
            submitPlan(transcript);
          }
        };
        recognition.onerror = () => {
          setMicListening(false);
          submitPlan();
        };
        recognition.onend = () => setMicListening(false);
        recognition.start();
        return;
      } catch {
        setMicListening(false);
      }
    }
    // Fallback when SpeechRecognition isn't available: trigger the Loire prompt directly
    submitPlan();
  };

  const regionIcon = (region: 'loire' | 'normandy' | 'champagne') => {
    if (region === 'loire') return <Compass className="w-5 h-5 text-renault-yellow" />;
    if (region === 'normandy') return <Waves className="w-5 h-5 text-text-secondary" />;
    return <Mountain className="w-5 h-5 text-text-secondary" />;
  };

  return (
    <div className="w-full h-full flex bg-cabin-bg">
      {/* Left 40% */}
      <div className="w-[44%] h-full p-5 flex flex-col justify-between gap-3 overflow-y-auto cabin-scroll border-r border-cabin-line z-10 bg-cabin-bg">
        {/* Greeting + Passport shortcut */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[15px] text-text-secondary font-medium">{t.greeting}</p>
            <h1 className="text-[24px] leading-[30px] font-semibold text-white">
              {t.whereToToday}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setScreen('passport')}
            className="min-h-[44px] px-3 rounded-full bg-cabin-surface border border-cabin-line text-[14px] font-medium text-text-secondary hover:text-white hover:bg-cabin-surface-2"
          >
            {t.familyPassport}
          </button>
        </div>

        {/* Voice prompt card */}
        <div className="rounded-card bg-cabin-surface border border-cabin-line p-3.5 space-y-2.5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={handleMicClick}
              aria-label="Speak journey request"
              className={`w-[72px] h-[72px] rounded-full bg-renault-yellow text-black flex items-center justify-center shrink-0 transition-transform active:scale-95 ${
                micListening ? 'ring-4 ring-renault-yellow/40' : ''
              }`}
            >
              <Mic className="w-8 h-8 stroke-[2.2]" />
            </button>
            <p className="text-[15px] leading-[20px] text-text-secondary italic">
              {t.promptPlaceholder}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitPlan();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Planifie la Loire avec deux enfants...'
                  : 'Plan the Loire with two kids...'
              }
              className="flex-1 h-11 px-3.5 rounded-btn bg-cabin-bg border border-cabin-line text-[15px] text-white placeholder:text-text-tertiary focus:outline-none focus:border-renault-yellow"
            />
            <button
              type="submit"
              aria-label="Send"
              className="w-11 h-11 rounded-btn bg-renault-yellow text-black flex items-center justify-center shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          {planNotice && (
            <div className="px-3 py-2 rounded-lg bg-cabin-surface-2 border border-status-warning/40 text-[14px] text-status-warning">
              {planNotice}
            </div>
          )}
        </div>

        {/* Who's on board */}
        <div className="space-y-1.5">
          <div className="text-[13px] font-medium text-text-secondary uppercase tracking-wider">
            {t.whosOnBoard}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {family.members.map((m) => {
              const selected = selectedMembers.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMember(m.id)}
                  className={`h-9 px-3 rounded-full text-[14px] font-medium flex items-center gap-1.5 border transition-colors ${
                    selected
                      ? 'bg-renault-yellow-soft border-renault-yellow text-white'
                      : 'bg-cabin-surface border-cabin-line text-text-secondary'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-cabin-surface-2 text-[11px] font-bold flex items-center justify-center text-white">
                    {m.initial}
                  </span>
                  <span>
                    {m.name}
                    {m.age ? ` ${m.age}` : ''}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={toggleGuest}
              className={`h-9 px-3 rounded-full text-[14px] font-medium border transition-colors ${
                hasGuest
                  ? 'bg-renault-yellow-soft border-renault-yellow text-white'
                  : 'bg-cabin-surface border-cabin-line text-text-secondary'
              }`}
            >
              {t.guest}
            </button>
          </div>
        </div>

        {/* Ready-made journeys */}
        <div className="space-y-1.5">
          <div className="text-[13px] font-medium text-text-secondary uppercase tracking-wider">
            {t.readyMadeTitle}
          </div>
          <div className="space-y-1.5">
            {readyMadeJourneys.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => selectReadyMade(j.region)}
                className="w-full min-h-[48px] px-3 py-2 rounded-btn bg-cabin-surface border border-cabin-line hover:bg-cabin-surface-2 flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cabin-surface-2 border border-cabin-line flex items-center justify-center shrink-0">
                    {regionIcon(j.region)}
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-white">
                      {lang === 'fr' ? j.titleFr : j.titleEn}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[14px] text-text-secondary">
                  <span>{lang === 'fr' ? j.durationFr : j.durationEn}</span>
                  <ChevronRight className="w-4 h-4 text-text-tertiary" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right 56% dark map centred on Paris */}
      <div className="flex-1 h-full relative">
        <JourneyMap mode="paris" />
      </div>
    </div>
  );
};
