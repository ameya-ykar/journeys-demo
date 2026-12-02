import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDemoStore } from '../store/demoStore';
import { getTranslations } from '../i18n';
import { partnerWeeklyVisits } from '../data/passport';

export const PartnerPage: React.FC = () => {
  const lang = useDemoStore((s) => s.lang);
  const partnerVisitsWeek = useDemoStore((s) => s.partnerVisitsWeek);
  const partnerVisitsMonth = useDemoStore((s) => s.partnerVisitsMonth);

  const t = getTranslations(lang);

  const feesDue = (partnerVisitsMonth * 2.6).toFixed(2);
  const chartData = partnerWeeklyVisits.map((row, idx) =>
    idx === partnerWeeklyVisits.length - 1
      ? { ...row, visits: partnerVisitsWeek }
      : row
  );

  return (
    <div className="flex-1 overflow-y-auto bg-page-bg text-page-ink light-page">
      <div className="max-w-[1120px] mx-auto px-8 py-8 space-y-7">
        {/* Header */}
        <header className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-[32px] leading-[38px] font-bold tracking-tight">
                {t.partnerHeader}
              </h1>
              <span className="px-3 py-1 rounded-full bg-renault-black text-white text-xs font-semibold">
                {t.demoPartnerChip}
              </span>
            </div>
            <div className="w-16 h-[4px] bg-renault-yellow mt-2 rounded-full" />
          </div>
          <span className="text-sm text-neutral-500 font-medium">
            Chambord · Loir-et-Cher (41)
          </span>
        </header>

        {/* KPI row */}
        <section className="grid grid-cols-4 gap-4">
          <div className="bg-page-card rounded-card p-5 border border-black/10">
            <div className="text-sm font-medium text-neutral-500">{t.verifiedWeekKpi}</div>
            <motion.div
              key={partnerVisitsWeek}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.35 }}
              className="text-3xl font-bold mt-1 flex items-center gap-2"
            >
              <span>{partnerVisitsWeek}</span>
              {partnerVisitsWeek > 14 && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-renault-yellow text-black">
                  +1 live
                </span>
              )}
            </motion.div>
          </div>

          <div className="bg-page-card rounded-card p-5 border border-black/10">
            <div className="text-sm font-medium text-neutral-500">{t.thisMonthKpi}</div>
            <div className="text-3xl font-bold mt-1">{partnerVisitsMonth}</div>
          </div>

          <div className="bg-page-card rounded-card p-5 border border-black/10">
            <div className="text-sm font-medium text-neutral-500">{t.feesDueKpi}</div>
            <div className="text-3xl font-bold mt-1">€{feesDue}</div>
            <div className="text-xs text-neutral-400 mt-1">{partnerVisitsMonth} × €2.60</div>
          </div>

          <div className="bg-page-card rounded-card p-5 border border-black/10">
            <div className="text-sm font-medium text-neutral-500">{t.disputesOpenKpi}</div>
            <div className="text-3xl font-bold mt-1">0</div>
          </div>
        </section>

        {/* Chart + Offer */}
        <section className="grid grid-cols-3 gap-5">
          {/* Bar chart (2 cols) */}
          <div className="col-span-2 bg-page-card rounded-card p-6 border border-black/10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-semibold">{t.weeklyChartTitle}</h2>
              <div className="flex items-center gap-3 text-xs font-medium text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-black" />
                  {lang === 'fr' ? 'Semaines passées' : 'Previous weeks'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-renault-yellow border border-black/20" />
                  {lang === 'fr' ? 'Cette semaine' : 'Current week'}
                </span>
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E0" vertical={false} />
                  <XAxis dataKey="week" tick={{ fill: '#525252', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#525252', fontSize: 13 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(0,0,0,0.04)' }}
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid rgba(0,0,0,0.1)',
                      fontSize: '13px',
                    }}
                  />
                  <Bar dataKey="visits" radius={[6, 6, 0, 0]} maxBarSize={44}>
                    {chartData.map((entry, idx) => (
                      <Cell
                        key={entry.week}
                        fill={idx === chartData.length - 1 ? '#EFDF00' : '#111111'}
                        stroke={idx === chartData.length - 1 ? '#111111' : 'none'}
                        strokeWidth={idx === chartData.length - 1 ? 1 : 0}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right column: Your offer + How verified */}
          <div className="space-y-5">
            <div className="bg-page-card rounded-card p-5 border border-black/10 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold">{t.yourOfferTitle}</h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lang === 'fr' ? 'En ligne' : 'Live'}
                </span>
              </div>

              <div className="p-3.5 rounded-btn bg-cabin-bg text-white space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border border-partner-label text-partner-label">
                  {t.partnerOffer}
                </span>
                <div className="text-[15px] font-semibold">Crêperie du Parc</div>
                <div className="text-sm text-text-secondary">
                  {lang === 'fr' ? 'Menu famille −10 % · Code JRN-4F7K' : 'Family menu −10 % · Code JRN-4F7K'}
                </div>
              </div>

              <div className="text-xs font-medium text-neutral-500">{t.offerStatusLive}</div>
            </div>

            <div className="bg-page-card rounded-card p-5 border border-black/10 space-y-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-page-ink" />
                <h2 className="text-[17px] font-semibold">{t.howVerifiedTitle}</h2>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">{t.howVerifiedBody}</p>
              <div className="pt-2 border-t border-black/10 flex items-start gap-2 text-xs text-neutral-500">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t.privacyNote}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
