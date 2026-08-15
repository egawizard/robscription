import React, { useState } from 'react';
import { PROTOCOL_COMPARISON } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import { Layers, ShieldCheck, Cpu, Zap, ChevronDown, ChevronUp } from 'lucide-react';

export const ProtocolSpecs: React.FC = () => {
  const { t, language } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const faqItems = [
    {
      question: t.faq1Q,
      answer: t.faq1A
    },
    {
      question: t.faq2Q,
      answer: t.faq2A
    },
    {
      question: t.faq3Q,
      answer: t.faq3A
    },
    {
      question: t.faq4Q,
      answer: t.faq4A
    }
  ];

  return (
    <section className="py-16 bg-[#070B08] border-b border-[#00FF66]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold mb-3 border border-[#00FF66]/30">
            <Cpu className="w-3.5 h-3.5" /> {t.techPill}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            {t.whyRSC20Title} <span className="text-[#00FF66]">{t.whyRSC20Highlight}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 font-sans">
            {t.whyRSC20Desc}
          </p>
        </div>

        {/* Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl p-6 hover:border-[#00FF66]/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-white mb-2">{t.pillar1Title}</h3>
            <p className="text-gray-400 text-xs font-sans leading-relaxed">
              {t.pillar1Desc}
            </p>
          </div>

          <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl p-6 hover:border-[#00FF66]/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-white mb-2">{t.pillar2Title}</h3>
            <p className="text-gray-400 text-xs font-sans leading-relaxed">
              {t.pillar2Desc}
            </p>
          </div>

          <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl p-6 hover:border-[#00FF66]/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-mono text-white mb-2">{t.pillar3Title}</h3>
            <p className="text-gray-400 text-xs font-sans leading-relaxed">
              {t.pillar3Desc}
            </p>
          </div>

        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h3 className="text-xl font-mono font-bold text-white mb-4 text-center">
            {t.comparisonMatrixTitle}
          </h3>

          <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#070B08] text-gray-400 border-b border-[#00FF66]/20 uppercase">
                  <tr>
                    <th className="py-4 px-6">{t.compMetricHeader}</th>
                    <th className="py-4 px-6 text-[#00FF66]">RSC-20 (Robinhood Chain)</th>
                    <th className="py-4 px-6 text-yellow-400">BRC-20 (Bitcoin)</th>
                    <th className="py-4 px-6 text-blue-400">ERC-20 (Ethereum)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#00FF66]/10 text-gray-200">
                  {PROTOCOL_COMPARISON.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#121E17] transition-colors">
                      <td className="py-4 px-6 font-bold text-white">
                        {language === 'zh' ? (
                          row.feature === 'Gas Fee / Inscription Cost' ? 'Gas 费用 / 铭刻成本' :
                          row.feature === 'Finality Speed' ? '确认速度 / 终性' :
                          row.feature === 'EVM Storage Impact' ? 'EVM 存储占用' :
                          row.feature === 'UTXO Dependency' ? 'UTXO 依赖' :
                          row.feature === 'Indexing Overhead' ? '索引解析开销' : row.feature
                        ) : row.feature}
                      </td>
                      <td className="py-4 px-6 text-[#00FF66] font-bold">
                        {language === 'zh' ? (
                          row.rsc20 === '< $0.0001 (Micro-cents)' ? '< $0.0001 (极微小)' :
                          row.rsc20 === 'Sub-second (< 1s)' ? '亚秒级 (< 1秒)' :
                          row.rsc20 === 'Zero (Calldata only)' ? '零 (仅占用 Calldata)' :
                          row.rsc20 === 'No (EOA Native)' ? '否 (原生 EOA)' :
                          row.rsc20 === 'Ultra-Lightweight Rust' ? '超轻量级 Rust 引擎' : row.rsc20
                        ) : row.rsc20}
                      </td>
                      <td className="py-4 px-6 text-gray-300">
                        {language === 'zh' ? (
                          row.brc20 === '$5.00 - $35.00+' ? '$5.00 - $35.00+' :
                          row.brc20 === '10 - 60 Minutes' ? '10 - 60 分钟' :
                          row.brc20 === 'N/A (UTXO Witness)' ? '不适用 (UTXO Witness)' :
                          row.brc20 === 'Yes (Ordinals)' ? '是 (Ordinals 序数)' :
                          row.brc20 === 'Heavy Ordinals Parser' ? '繁重 Ordinals 解析器' : row.brc20
                        ) : row.brc20}
                      </td>
                      <td className="py-4 px-6 text-gray-300">
                        {language === 'zh' ? (
                          row.erc20 === '$1.50 - $12.00+' ? '$1.50 - $12.00+' :
                          row.erc20 === '12 Seconds' ? '12 秒' :
                          row.erc20 === 'High (State SSTORE)' ? '高 (State SSTORE 存储)' :
                          row.erc20 === 'No (Account Based)' ? '否 (基于账户模型)' :
                          row.erc20 === 'Standard EVM State' ? '标准 EVM 状态树' : row.erc20
                        ) : row.erc20}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-mono font-bold text-white mb-6 text-center">
            {t.faqTitle}
          </h3>

          <div className="space-y-3">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-[#0D140F] border border-[#00FF66]/20 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left font-mono text-sm font-bold text-white flex items-center justify-between hover:text-[#00FF66]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#00FF66] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs font-sans text-gray-300 border-t border-[#00FF66]/10 pt-3 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

