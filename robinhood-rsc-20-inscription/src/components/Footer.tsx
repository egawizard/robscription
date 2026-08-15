import React from 'react';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigateTab: (tab: string) => void;
  onOpenReviewModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab, onOpenReviewModal }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#050806] border-t border-[#00FF66]/20 py-12 text-gray-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#00FF66]/15">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66] flex items-center justify-center overflow-hidden p-0.5">
                <img src="https://files.catbox.moe/wsfepb.png" alt="RSC-20 Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold text-white tracking-wider">
                RSC<span className="text-[#00FF66]">-20</span> INSCRIPTION
              </span>
            </div>
            <p className="text-gray-400 text-xs font-sans max-w-sm leading-relaxed">
              {t.footerBrandDesc}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#00FF66] text-[#070B08] hover:bg-[#00CC52] transition-all font-bold shadow-[0_0_12px_rgba(0,255,102,0.3)]"
              >
                <ShoppingCart className="w-3.5 h-3.5 fill-current" />
                <span>{t.buyRscPools}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://x.com/robinhood_rsc20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0D140F] border border-[#00FF66]/30 text-[#00FF66] hover:bg-[#00FF66] hover:text-[#070B08] transition-all font-bold"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>{t.followX}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-white font-bold block uppercase tracking-wider mb-2">{t.protocolHub}</span>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => onNavigateTab('overview')} className="hover:text-[#00FF66] transition-colors">
                  {t.tabOverview}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('indexer')} className="hover:text-[#00FF66] transition-colors text-[#00FF66]">
                  {t.navIndexer}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('genesis')} className="hover:text-[#00FF66] transition-colors flex items-center gap-1">
                  <span>{t.tabGenesis}</span>
                  <span className="px-1 bg-[#00FF66]/20 text-[#00FF66] text-[9px] rounded font-bold">TBA</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('explorer')} className="hover:text-[#00FF66] transition-colors">
                  {t.tabExplorer}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('specs')} className="hover:text-[#00FF66] transition-colors">
                  {t.tabSpecs}
                </button>
              </li>
            </ul>
          </div>

          {/* Community & Feedback */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-white font-bold block uppercase tracking-wider">{t.communityReview}</span>
            <p className="text-xs text-gray-400 font-sans">
              {t.communityReviewDesc}
            </p>
            <button
              onClick={onOpenReviewModal}
              className="px-4 py-2 bg-[#0D140F] border border-[#00FF66]/40 hover:border-[#00FF66] text-[#00FF66] font-bold rounded-xl transition-all"
            >
              {t.submitFeedback}
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            {t.copyrightText}
          </div>
          <div className="flex items-center gap-2 text-[#00FF66]">
            <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse"></span>
            <span>{t.testnetActiveStatus}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

