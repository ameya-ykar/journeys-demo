import React from 'react';
import { GripVertical, X, Plus, Zap, Mic } from 'lucide-react';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';
import { JourneyMap } from './JourneyMap';

export const PlanResultScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const stops = useDemoStore((s) => s.stops);
  const highlightedStopId = useDemoStore((s) => s.highlightedStopId);
  const removeStop = useDemoStore((s) => s.removeStop);
  const addExtraStop = useDemoStore((s) => s.addExtraStop);
  const reorderStop = useDemoStore((s) => s.reorderStop);
  const startJourney = useDemoStore((s) => s.startJourney);
  const setScreen = useDemoStore((s) => s.setScreen);

  const t = getTranslations(lang);

  return (
    <div className="w-full h-full flex bg-cabin-bg">
      {/* Left 56% map */}
      <div className="w-[56%] h-full relative border-r border-cabin-line">
        <JourneyMap mode="plan" stops={stops} highlightedStopId={highlightedStopId} />
      </div>

      {/* Right 42% Your journey panel */}
      <div className="w-[44%] h-full bg-cabin-bg px-3.5 py-2.5 flex flex-col justify-between overflow-hidden">
        <div className="pr-24">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[16px] leading-[20px] font-semibold text-white truncate">
              {t.routeHeader}
            </h2>
          </div>
          <p className="text-[13px] text-text-secondary truncate">{t.routeSub}</p>
        </div>

        {/* Stop list */}
        <div className="flex-1 overflow-y-auto cabin-scroll my-1.5 space-y-1.5 pr-1">
          {stops.map((stop, idx) => {
            const isHighlighted = highlightedStopId === stop.id;
            const isPartner = stop.label === 'partner';
            return (
              <div
                key={stop.id}
                className={`px-2.5 py-1.5 rounded-[12px] bg-cabin-surface border transition-colors flex items-center gap-2 ${
                  isHighlighted
                    ? 'border-renault-yellow bg-renault-yellow-soft'
                    : 'border-cabin-line hover:bg-cabin-surface-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => reorderStop(idx, idx === 0 ? 1 : idx - 1)}
                  title="Reorder"
                  className="text-text-tertiary hover:text-white shrink-0"
                >
                  <GripVertical className="w-3.5 h-3.5" />
                </button>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                    isPartner ? 'bg-partner-label text-black' : 'bg-renault-yellow text-black'
                  }`}
                >
                  {stop.n}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-[14px] leading-[18px] font-semibold text-white truncate">
                    {lang === 'fr' ? stop.nameFr : stop.nameEn}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                    {isPartner ? (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-partner-label text-partner-label shrink-0">
                        {t.partnerOffer}
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-renault-yellow text-renault-yellow shrink-0">
                        {t.journeysPick}
                      </span>
                    )}
                    {stop.charge && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] text-status-success font-medium shrink-0">
                        <Zap className="w-3 h-3 fill-current" />
                        {stop.charge.minutes}m
                      </span>
                    )}
                    <span className="text-[12px] text-text-secondary truncate">
                      {lang === 'fr' ? stop.subtitleFr : stop.subtitleEn}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeStop(stop.id)}
                  aria-label="Remove stop"
                  className="w-6 h-6 rounded-full hover:bg-cabin-line flex items-center justify-center text-text-tertiary hover:text-white shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={addExtraStop}
            className="w-full py-0.5 text-[13px] font-medium text-text-secondary hover:text-white flex items-center gap-1 px-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addStop.replace('+ ', '')}</span>
          </button>
        </div>

        {/* Footer actions */}
        <div className="space-y-1 pt-0.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => startJourney()}
              className="flex-1 h-[48px] rounded-btn bg-renault-yellow text-black text-[16px] font-semibold hover:brightness-95 transition"
            >
              {t.startJourney}
            </button>
            <button
              type="button"
              onClick={() => setScreen('home')}
              title={t.editWithVoice}
              className="h-[48px] px-3 rounded-btn bg-cabin-surface border border-cabin-line text-text-secondary hover:text-white inline-flex items-center justify-center shrink-0"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] leading-[13px] text-text-tertiary truncate">
            {t.transparencyCaption}
          </p>
        </div>
      </div>
    </div>
  );
};
