import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Network, ExternalLink, ShieldCheck, Zap, ArrowRight, MessageSquareQuote } from 'lucide-react';

interface EcosystemCommunityProps {
  onOpenReviewModal: () => void;
}

export const EcosystemCommunity: React.FC<EcosystemCommunityProps> = ({ onOpenReviewModal }) => {
  const { t } = useLanguage();

  const partners = [
    {
      name: 'Robinhood Wallet',
      badge: 'Native Support',
      desc: t.robinhoodWalletDesc,
      icon: 'https://files.catbox.moe/wsfepb.png'
    },
    {
      name: 'SushiSwap',
      badge: 'Live Trading',
      desc: 'Decentralized AMM Liquidity & Swap for $RSC',
      icon: 'https://raw.githubusercontent.com/sushiswap/art/master/sushi/logo-256x256.png'
    },
    {
      name: 'MetaMask',
      badge: 'EVM Compatible',
      desc: t.metaMaskDesc,
      icon: 'https://raw.githubusercontent.com/MetaMask/brand-resources/master/SVG/metamask-fox.svg'
    },
    {
      name: 'Rabby Wallet',
      badge: 'Multi-chain Security',
      desc: t.rabbyDesc,
      icon: 'https://rabby.io/static/images/logo.png'
    },
    {
      name: 'OKX Web3 Wallet',
      badge: 'Inscription Friendly',
      desc: t.okxDesc,
      icon: 'https://static.okx.com/cdn/assets/imgs/221/9E4C93F421D8317A.png'
    },
    {
      name: 'RSC-20 Rust Indexer',
      badge: 'Open Source',
      desc: 'Sub-second block parsing & deterministic validation',
      icon: 'https://www.rust-lang.org/static/images/rust-logo-blk.svg'
    }
  ];

  return (
    <section className="py-16 bg-[#050806] border-b border-[#00FF66]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold mb-3 border border-[#00FF66]/30">
            <Network className="w-3.5 h-3.5" /> {t.ecosystemTag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            {t.ecosystemTitle} <span className="text-[#00FF66]">{t.ecosystemTitleHighlight}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 font-sans">
            {t.ecosystemDesc}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl p-6 hover:border-[#00FF66]/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#070B08] border border-[#00FF66]/30 p-2 flex items-center justify-center overflow-hidden">
                    <img
                      src={p.icon}
                      alt={p.name}
                      className="w-full h-full object-contain filter drop-shadow"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 font-mono text-[10px] font-bold uppercase">
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold font-mono text-white group-hover:text-[#00FF66] transition-colors mb-1">
                  {p.name}
                </h3>
                <p className="text-gray-400 text-xs font-sans leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#00FF66]/10 flex items-center gap-1 text-[11px] font-mono text-[#00FF66] font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Robinhood Chain Ready</span>
              </div>
            </div>
          ))}
        </div>

        {/* Big Community Callout Banner */}
        <div className="bg-gradient-to-r from-[#0D140F] via-[#121E17] to-[#0D140F] border-2 border-[#00FF66] rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-[0_0_40px_rgba(0,255,102,0.2)]">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#00FF66]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF66]/20 text-[#00FF66] text-xs font-mono font-bold border border-[#00FF66]/40">
                <Zap className="w-3.5 h-3.5" /> ROBINHOOD CHAIN COMMUNITY
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                {t.joinCommunityTitle}
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                {t.joinCommunityDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto shrink-0">
              <a
                href="https://x.com/robinhood_rsc20"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#00FF66] text-[#070B08] font-mono text-xs font-bold hover:bg-[#00CC52] transition-all shadow-[0_0_20px_rgba(0,255,102,0.4)] flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>{t.joinXNow}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenReviewModal}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/40 text-[#00FF66] hover:bg-[#00FF66] hover:text-[#070B08] transition-all font-mono text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageSquareQuote className="w-4 h-4" />
                <span>{t.submitFeedback}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
