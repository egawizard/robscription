import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, CheckCircle2, Flame, Rocket, Sparkles } from 'lucide-react';

export const RoadmapTimeline: React.FC = () => {
  const { t } = useLanguage();

  const milestones = [
    {
      quarter: 'Q1 2026',
      status: t.q1Status,
      statusColor: 'bg-[#00FF66]/20 text-[#00FF66] border-[#00FF66]/40',
      icon: CheckCircle2,
      title: t.q1Title,
      desc: t.q1Desc,
      active: true
    },
    {
      quarter: 'Q2 2026',
      status: t.q2Status,
      statusColor: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
      icon: Flame,
      title: t.q2Title,
      desc: t.q2Desc,
      active: true
    },
    {
      quarter: 'Q3 2026',
      status: t.q3Status,
      statusColor: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
      icon: Rocket,
      title: t.q3Title,
      desc: t.q3Desc,
      active: false
    },
    {
      quarter: 'Q4 2026',
      status: t.q4Status,
      statusColor: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
      icon: Sparkles,
      title: t.q4Title,
      desc: t.q4Desc,
      active: false
    }
  ];

  return (
    <section className="py-16 bg-[#070B08] border-b border-[#00FF66]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold mb-3 border border-[#00FF66]/30">
            <Compass className="w-3.5 h-3.5" /> {t.roadmapTag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            {t.roadmapTitle} <span className="text-[#00FF66]">{t.roadmapTitleHighlight}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 font-sans">
            {t.roadmapDesc}
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className={`bg-[#0D140F] border rounded-3xl p-6 relative flex flex-col justify-between transition-all hover:scale-[1.02] ${
                  m.active
                    ? 'border-[#00FF66]/40 shadow-[0_0_20px_rgba(0,255,102,0.15)]'
                    : 'border-[#00FF66]/15 opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {m.quarter}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${m.statusColor}`}
                    >
                      {m.status}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-2xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold font-mono text-white mb-2 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-gray-400 text-xs font-sans leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#00FF66]/10 flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span>PHASE 0{idx + 1}</span>
                  <span className="text-[#00FF66]">RSC-20 ROADMAP</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
