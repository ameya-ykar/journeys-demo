import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDemoStore } from '../../store/demoStore';
import { getTranslations } from '../../i18n';

export const PlanningScreen: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const promptText = useDemoStore((s) => s.promptText);
  const t = getTranslations(lang);

  const [checkedCount, setCheckedCount] = useState(0);

  useEffect(() => {
    setCheckedCount(0);
    const t1 = window.setTimeout(() => setCheckedCount(1), 550);
    const t2 = window.setTimeout(() => setCheckedCount(2), 1250);
    const t3 = window.setTimeout(() => setCheckedCount(3), 1900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  const items = [t.planCheck1, t.planCheck2, t.planCheck3];

  return (
    <div className="w-full h-full bg-cabin-bg p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-[640px] space-y-6">
        {/* Right-aligned user speech bubble */}
        <div className="flex justify-end">
          <div className="max-w-[82%] px-5 py-3.5 rounded-card rounded-br-sm bg-cabin-surface-2 border border-cabin-line text-[18px] text-white">
            “{promptText}”
          </div>
        </div>

        {/* Planning status */}
        <div className="bg-cabin-surface border border-cabin-line rounded-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="text-[22px] font-semibold text-white">{t.planningTitle}</span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-2.5 h-2.5 rounded-full bg-renault-yellow"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {items.map((label, idx) => {
              const done = checkedCount > idx;
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0.35, y: 4 }}
                  animate={{ opacity: done ? 1 : 0.45, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3.5 text-[18px]"
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                      done
                        ? 'bg-renault-yellow border-renault-yellow text-black'
                        : 'bg-cabin-bg border-cabin-line text-transparent'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className={done ? 'text-white font-medium' : 'text-text-secondary'}>
                    {label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
