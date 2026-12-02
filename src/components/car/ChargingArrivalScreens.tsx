import React, { useState } from 'react';
import { Zap, Footprints, Award, ArrowLeft, RotateCcw, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';
import { ChateauLineArt, StampBadge, JourneysWordmark } from '../BrandAssets';

export const ChargingScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const arriveAtChambord = useDemoStore((s) => s.arriveAtChambord);
  const t = getTranslations(lang);

  return (
    <div className="w-full h-full bg-cabin-bg p-6 flex flex-col justify-between">
      <div className="max-w-[780px] mx-auto w-full flex-1 flex flex-col justify-center gap-5">
        {/* Charging status card */}
        <div className="rounded-card bg-cabin-surface border border-cabin-line p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-status-success/15 border border-status-success/40 flex items-center justify-center">
                <Zap className="w-5 h-5 text-status-success fill-current" />
              </div>
              <h1 className="text-[22px] font-semibold text-white">{t.chargingTitle}</h1>
            </div>
            <span className="text-[15px] font-semibold text-status-success">14 % → 80 %</span>
          </div>
          <div className="h-3 w-full rounded-full bg-cabin-bg border border-cabin-line overflow-hidden">
            <motion.div
              initial={{ width: '18%' }}
              animate={{ width: '62%' }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="h-full bg-status-success rounded-full"
            />
          </div>
        </div>

        {/* While you charge */}
        <div className="space-y-3">
          <h2 className="text-[15px] font-semibold uppercase tracking-wider text-text-secondary">
            {t.whileYouCharge}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => arriveAtChambord()}
              className="min-h-[120px] p-5 rounded-card bg-cabin-surface border border-cabin-line hover:bg-cabin-surface-2 text-left flex flex-col justify-between gap-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border border-renault-yellow text-renault-yellow">
                  {t.journeysPick}
                </span>
                <Footprints className="w-4 h-4 text-text-secondary" />
              </div>
              <div>
                <div className="text-[20px] font-semibold text-white">
                  {t.chargeSuggestion1Title}
                </div>
                <div className="text-[15px] text-text-secondary">{t.chargeSuggestion1Sub}</div>
              </div>
            </button>

            <div className="min-h-[120px] p-5 rounded-card bg-cabin-surface border border-partner-label/50 text-left flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border border-partner-label text-partner-label">
                  {t.partnerOffer}
                </span>
                <Footprints className="w-4 h-4 text-text-secondary" />
              </div>
              <div>
                <div className="text-[20px] font-semibold text-white">
                  {t.chargeSuggestion2Title}
                </div>
                <div className="text-[15px] text-text-secondary">{t.chargeSuggestion2Sub}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[780px] mx-auto w-full flex justify-end">
        <button
          type="button"
          onClick={() => arriveAtChambord()}
          className="h-[64px] px-8 rounded-btn bg-renault-yellow text-black text-[18px] font-semibold"
        >
          {t.continueToChambord}
        </button>
      </div>
    </div>
  );
};

export const ArrivalScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const arm = useDemoStore((s) => s.arm);
  const arrivalPhase = useDemoStore((s) => s.arrivalPhase);
  const dwellProgress = useDemoStore((s) => s.dwellProgress);
  const completeDwell = useDemoStore((s) => s.completeDwell);
  const setScreen = useDemoStore((s) => s.setScreen);
  const prefersReduced = useReducedMotion();

  const t = getTranslations(lang);

  return (
    <div className="w-full h-full bg-cabin-bg p-6 flex items-center justify-center">
      {arrivalPhase !== 'stamped' ? (
        <div className="max-w-[760px] w-full space-y-5">
          {/* Dark gradient hero card with line-art château (no photos of people) */}
          <div className="rounded-card bg-gradient-to-br from-cabin-surface-2 via-cabin-surface to-cabin-bg border border-cabin-line p-6 flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-cabin-bg border border-cabin-line flex items-center justify-center shrink-0">
              <ChateauLineArt size={64} className="text-renault-yellow" />
            </div>
            <div className="space-y-1.5">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border border-renault-yellow text-renault-yellow">
                {t.journeysPick}
              </span>
              <h1 className="text-[26px] leading-[32px] font-semibold text-white">
                {t.arrivedAt}
              </h1>
              <p className="text-[15px] text-text-secondary">{t.stampUnlockCaption}</p>
            </div>
          </div>

          {/* Dwell progress */}
          <div className="rounded-card bg-cabin-surface border border-cabin-line p-5 space-y-3">
            <div className="flex items-center justify-between text-[15px]">
              <span className="text-text-secondary font-medium">{t.stampUnlockCaption}</span>
              <span className="text-white font-semibold">{Math.round(dwellProgress * 100)} %</span>
            </div>
            <div className="h-3 w-full rounded-full bg-cabin-bg border border-cabin-line overflow-hidden">
              <div
                className="h-full bg-renault-yellow rounded-full transition-all duration-75"
                style={{ width: `${Math.round(dwellProgress * 100)}%` }}
              />
            </div>
            {arrivalPhase === 'arrived' && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => completeDwell()}
                  className="h-[64px] px-7 rounded-btn bg-renault-yellow text-black text-[17px] font-semibold"
                >
                  {t.completeDwell}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="max-w-[820px] w-full flex flex-col gap-4">
          <div className="flex items-center gap-6 rounded-card bg-cabin-surface border border-cabin-line p-5">
            {/* Animated stamp award (900ms, scale 0.6 -> 1, rotate -8 -> 0, yellow ring pulse) */}
            <div className="relative flex items-center justify-center shrink-0">
              {!prefersReduced && (
                <motion.span
                  initial={{ scale: 0.7, opacity: 0.9 }}
                  animate={{ scale: 1.35, opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border-4 border-renault-yellow pointer-events-none"
                />
              )}
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { scale: 0.6, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: prefersReduced ? 0.25 : 0.9, ease: 'easeOut' }}
              >
                <StampBadge ringText="CHAMBORD · LOIRE · 2027" collected size={136} highlight />
              </motion.div>
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-[28px] leading-[34px] font-semibold text-white">
                  {t.stampCollected}
                </h1>
                {arm === 'B' && (
                  <span className="px-3.5 py-1 rounded-full bg-renault-yellow text-black text-[15px] font-bold">
                    {t.renaultCreditBonus}
                  </span>
                )}
              </div>
              <p className="text-[18px] text-text-secondary">{t.loireProgress}</p>

              {/* Partner offer card */}
              <div className="mt-2 p-3.5 rounded-btn bg-cabin-bg border border-partner-label/60 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-partner-label">
                      {t.partnerOffer}
                    </span>
                    <span className="text-[15px] font-semibold text-white">
                      Crêperie du Parc · {lang === 'fr' ? 'Menu famille −10 %' : 'Family menu −10 %'}
                    </span>
                  </div>
                  <div className="text-[14px] text-text-secondary">{t.partnerOfferShowCounter}</div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-cabin-surface-2 border border-cabin-line font-mono text-[15px] font-bold text-white shrink-0">
                  JRN-4F7K
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setScreen('passport')}
              className="h-[64px] px-7 rounded-btn bg-cabin-surface border border-cabin-line text-white text-[17px] font-semibold hover:bg-cabin-surface-2 flex items-center gap-2"
            >
              <Award className="w-5 h-5 text-renault-yellow" />
              <span>{t.seeFamilyPassport}</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="h-[64px] px-8 rounded-btn bg-renault-yellow text-black text-[17px] font-semibold"
            >
              {t.continueJourney}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const CarPassportScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const arm = useDemoStore((s) => s.arm);
  const stamps = useDemoStore((s) => s.stamps);
  const newlyCollectedStampId = useDemoStore((s) => s.newlyCollectedStampId);
  const creditEuros = useDemoStore((s) => s.creditEuros);
  const setScreen = useDemoStore((s) => s.setScreen);
  const partnerToastVisible = useDemoStore((s) => s.partnerToastVisible);
  const navigate = useNavigate();

  const t = getTranslations(lang);
  const [tab, setTab] = useState<'loire' | 'normandy' | 'all'>('loire');

  const totalCollected = stamps.filter((s) => s.collected).length;
  const visibleStamps =
    tab === 'all' ? stamps : stamps.filter((s) => s.set === tab);

  return (
    <div className="w-full h-full bg-cabin-bg p-5 flex flex-col gap-3 relative">
      {/* Header */}
      <div className="flex items-center justify-between pr-24">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="w-12 h-12 rounded-full bg-cabin-surface border border-cabin-line flex items-center justify-center text-white hover:bg-cabin-surface-2"
            aria-label={t.backToHome}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[22px] font-semibold text-white">
              {t.familyPassport} · {lang === 'fr' ? 'Famille Martin' : 'Martin family'}
            </h1>
            <p className="text-[15px] text-text-secondary">
              {totalCollected} {t.stampsWord}
              {arm === 'B' ? ` · €${creditEuros} ${t.creditWord}` : ''}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-cabin-surface p-1 rounded-full border border-cabin-line">
          {(
            [
              { id: 'loire', label: t.tabLoire },
              { id: 'normandy', label: t.tabNormandy },
              { id: 'all', label: t.tabAll },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-1.5 rounded-full text-[15px] font-semibold transition-colors ${
                tab === item.id ? 'bg-renault-yellow text-black' : 'text-text-secondary hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4x3 stamp grid */}
      <div className="flex-1 overflow-y-auto cabin-scroll pr-1">
        <div className="grid grid-cols-4 gap-3">
          {visibleStamps.map((st) => {
            const isNew = st.id === newlyCollectedStampId && st.collected;
            return (
              <div
                key={st.id}
                className={`p-3 rounded-card bg-cabin-surface border flex flex-col items-center justify-center gap-2 ${
                  isNew ? 'border-renault-yellow bg-renault-yellow-soft' : 'border-cabin-line'
                }`}
              >
                <StampBadge
                  ringText={st.ringText}
                  collected={st.collected}
                  size={74}
                  highlight={isNew}
                />
                <span
                  className={`text-[15px] font-medium text-center truncate w-full ${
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

      {/* Guided demo t=75s split toast for Partner dashboard */}
      {partnerToastVisible && (
        <div className="absolute bottom-4 left-5 right-5 z-30 p-4 rounded-card bg-cabin-surface-2 border border-partner-label flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-partner-label text-black">
              PARTNER
            </span>
            <span className="text-[16px] font-semibold text-white">{t.partnerToast}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/partner')}
            className="h-11 px-4 rounded-btn bg-renault-yellow text-black text-[15px] font-semibold inline-flex items-center gap-1.5 shrink-0"
          >
            <span>{t.viewPartnerDashboard}</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export const EndCardScreen: React.FC<{ onReplay: () => void }> = ({ onReplay }) => {
  const lang = useDemoStore((s) => s.lang);
  const setScreen = useDemoStore((s) => s.setScreen);
  const t = getTranslations(lang);

  return (
    <div className="w-full h-full bg-cabin-bg flex flex-col items-center justify-center p-8 text-center gap-6">
      <JourneysWordmark className="text-[44px]" />
      <p className="text-[24px] leading-[32px] font-medium text-text-secondary max-w-[560px]">
        {t.endCardSub}
      </p>
      <div className="flex items-center gap-4 pt-2">
        <button
          type="button"
          onClick={onReplay}
          className="h-[64px] px-8 rounded-btn bg-renault-yellow text-black text-[18px] font-semibold inline-flex items-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>{t.replayDemo}</span>
        </button>
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="h-[64px] px-7 rounded-btn bg-cabin-surface border border-cabin-line text-white text-[18px] font-semibold hover:bg-cabin-surface-2"
        >
          {t.backToHome}
        </button>
      </div>
    </div>
  );
};
