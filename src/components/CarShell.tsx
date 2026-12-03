import React from 'react';
import {
  Map,
  Music2,
  Phone,
  Car,
  LayoutGrid,
  Wifi,
  Signal,
  Mic,
  BatteryCharging,
  AlertTriangle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { DiamondPlaceholder, GoogleMapsPin } from './BrandAssets';

interface CarShellProps {
  children: React.ReactNode;
}

export const CarShell: React.FC<CarShellProps> = ({ children }) => {
  const lang = useDemoStore((s) => s.lang);
  const clock = useDemoStore((s) => s.clock);
  const soc = useDemoStore((s) => s.soc);
  const rangeKm = useDemoStore((s) => s.rangeKm);
  const micListening = useDemoStore((s) => s.micListening);
  const activeApp = useDemoStore((s) => s.activeApp);
  const setActiveApp = useDemoStore((s) => s.setActiveApp);
  const tripActive = useDemoStore((s) => s.tripActive);
  const driveState = useDemoStore((s) => s.driveState);
  const speed = useDemoStore((s) => s.speed);
  const carToast = useDemoStore((s) => s.carToast);
  const showCarToast = useDemoStore((s) => s.showCarToast);
  const screen = useDemoStore((s) => s.screen);

  const t = getTranslations(lang);

  const dockItems = [
    { id: 'maps', label: t.dockMaps, icon: Map },
    { id: 'media', label: t.dockMedia, icon: Music2 },
    { id: 'phone', label: t.dockPhone, icon: Phone },
    { id: 'journeys', label: t.dockJourneys, icon: null },
    { id: 'vehicle', label: t.dockVehicle, icon: Car },
    { id: 'apps', label: t.dockApps, icon: LayoutGrid },
  ] as const;

  const handleDockClick = (id: string) => {
    if (id === 'journeys') {
      setActiveApp('journeys');
    } else if (id === 'maps') {
      setActiveApp('maps');
    } else {
      showCarToast(t.notPartOfDemo);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Car device bezel */}
      <div className="car-bezel rounded-bezel p-5 w-full max-w-[980px]">
        {/* 16:9 screen inside */}
        <div
          className="car-screen relative w-full aspect-[16/9] bg-cabin-bg text-text-primary rounded-[14px] overflow-hidden flex flex-col border border-cabin-line select-none"
        >
          {/* Status bar (44px) */}
          <div className="h-[44px] shrink-0 px-5 flex items-center justify-between bg-renault-black/90 border-b border-cabin-line z-30">
            {/* Left */}
            <div className="flex items-center gap-2.5 min-w-[160px]">
              {activeApp === 'journeys' ? (
                <>
                  <DiamondPlaceholder size={20} className="text-white" />
                  <span className="text-[15px] font-semibold tracking-tight text-white">
                    Journeys
                  </span>
                </>
              ) : (
                <span className="text-[15px] font-semibold text-white">{clock}</span>
              )}
            </div>

            {/* Centre */}
            <div className="flex items-center gap-3 text-[15px] font-medium text-text-primary">
              <span>{clock}</span>
              <span className="text-cabin-line">·</span>
              <span className="text-text-secondary">14 °C</span>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3.5 text-[15px] text-text-secondary">
              <div className="flex items-center gap-1 text-xs font-semibold">
                <span>4G</span>
                <Signal className="w-3.5 h-3.5" />
              </div>
              <Wifi className="w-4 h-4" />
              <div className="relative flex items-center">
                <Mic className={`w-4 h-4 ${micListening ? 'text-renault-yellow' : 'text-text-secondary'}`} />
                {micListening && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-renault-yellow" />
                )}
              </div>
              <div className="flex items-center gap-1.5 text-[15px] font-medium text-text-primary">
                <BatteryCharging
                  className={`w-4 h-4 ${
                    soc <= 20 ? 'text-status-warning' : 'text-status-success'
                  }`}
                />
                <span>
                  {soc} % · {rangeKm} km
                </span>
              </div>
              <div
                className="w-7 h-7 rounded-full bg-cabin-surface-2 border border-cabin-line flex items-center justify-center text-xs font-bold text-white"
                title="Claire"
              >
                C
              </div>
            </div>
          </div>

          {/* Main screen viewport */}
          <div className="relative flex-1 overflow-hidden">
            {children}

            {/* Drive-state pill (top-right corner under status bar) */}
            {screen !== 'end_card' && (
              <div className="absolute top-3 right-4 z-30 pointer-events-none">
                {driveState === 'PARKED' && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cabin-surface/90 border border-cabin-line text-[13px] font-semibold text-white">
                    <span className="w-4 h-4 rounded-sm bg-white/15 flex items-center justify-center text-[11px] font-bold text-white">
                      P
                    </span>
                    <span>{t.parked}</span>
                  </div>
                )}
                {driveState === 'MOVING' && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cabin-surface/90 border border-cabin-line text-[13px] font-semibold text-white">
                    <span className="w-2 h-2 rounded-full bg-status-success" />
                    <span>
                      {t.moving} · {speed} km/h
                    </span>
                  </div>
                )}
                {driveState === 'HIGH_WORKLOAD' && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cabin-bg/95 border border-status-warning text-[13px] font-semibold text-status-warning">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{t.highWorkload}</span>
                  </div>
                )}
              </div>
            )}

            {/* Top-center car toast (2s) */}
            <AnimatePresence>
              {carToast && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-cabin-surface-2 border border-cabin-line text-[15px] font-medium text-white"
                  role="status"
                >
                  {carToast}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* App dock (72px) — always active, belongs to OS */}
          <div className="h-[72px] shrink-0 bg-renault-black border-t border-cabin-line px-8 flex items-center justify-around z-30">
            {dockItems.map((item) => {
              const isActive = item.id === activeApp;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleDockClick(item.id)}
                  className="relative h-full min-w-[84px] flex flex-col items-center justify-center gap-1 text-text-secondary hover:text-white transition-colors"
                >
                  {isActive && (
                    <span className="absolute top-0 left-3 right-3 h-[3px] bg-renault-yellow rounded-b-full" />
                  )}
                  <div className="relative flex items-center justify-center">
                    {item.id === 'journeys' ? (
                      <DiamondPlaceholder
                        size={24}
                        className={isActive ? 'text-white' : 'text-text-secondary'}
                      />
                    ) : item.id === 'maps' ? (
                      <GoogleMapsPin size={24} />
                    ) : (
                      Icon && (
                        <Icon
                          className={`w-6 h-6 ${isActive ? 'text-white' : 'text-text-secondary'}`}
                        />
                      )
                    )}
                    {item.id === 'journeys' && tripActive && (
                      <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-renault-yellow border border-black" />
                    )}
                  </div>
                  <span
                    className={`text-[13px] font-medium ${
                      isActive ? 'text-white' : 'text-text-tertiary'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Caption under frame */}
      <p className="mt-3 text-[13px] text-neutral-500 font-medium">{t.simulatedCaption}</p>
    </div>
  );
};
