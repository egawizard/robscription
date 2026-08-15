import React, { useState } from 'react';
import { WalletState } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Wallet, ExternalLink, ChevronDown, Sparkles, ShoppingCart, Globe, Check, Flame } from 'lucide-react';

interface HeaderProps {
  wallet: WalletState;
  onOpenWalletModal: () => void;
  onDisconnectWallet: () => void;
  onClaimFaucet: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenRobsMintModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  wallet,
  onOpenWalletModal,
  onDisconnectWallet,
  onClaimFaucet,
  activeTab,
  setActiveTab,
  onOpenRobsMintModal
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: t.navOverview },
    { id: 'indexer', label: t.navIndexer },
    { id: 'genesis', label: t.navGenesis, badge: 'TBA' },
    { id: 'trade', label: t.navTrade },
    { id: 'explorer', label: t.navExplorer },
    { id: 'specs', label: t.navSpecs },
    { id: 'whitelist', label: t.navWhitelist }
  ];

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070B08]/90 backdrop-blur-md border-b border-[#00FF66]/20 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-[#0D140F] border border-[#00FF66]/40 neon-border group hover:border-[#00FF66] transition-all overflow-hidden p-1">
              <img src="https://files.catbox.moe/wsfepb.png" alt="RSC-20 Logo" className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FF66]"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-wider text-white font-mono">
                  RSC<span className="text-[#00FF66] neon-text-glow">-20</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 rounded-full">
                  {t.comingSoon}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                {t.protocolSub}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0D140F]/80 p-1.5 rounded-2xl border border-[#00FF66]/15">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                  activeTab === item.id
                    ? 'bg-[#00FF66] text-[#070B08] font-bold shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                    : 'text-gray-300 hover:text-white hover:bg-[#121E17]'
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className={`px-1.5 py-0.2 text-[9px] rounded font-bold uppercase ${
                    activeTab === item.id ? 'bg-[#070B08] text-[#00FF66]' : 'bg-[#00FF66]/20 text-[#00FF66]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-gray-200 bg-[#0D140F] border border-[#00FF66]/30 hover:border-[#00FF66] rounded-xl transition-all shadow-[0_0_10px_rgba(0,255,102,0.1)]"
                title={t.selectLanguage}
              >
                <Globe className="w-3.5 h-3.5 text-[#00FF66]" />
                <span className="font-bold">{language === 'zh' ? '中文' : 'EN'}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-[#0D140F] border border-[#00FF66]/40 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-2 py-1 text-[10px] font-mono text-gray-400 border-b border-[#00FF66]/15 mb-1">
                    {t.selectLanguage}
                  </div>
                  <button
                    onClick={() => {
                      setLanguage('zh');
                      setShowLangMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-mono rounded-xl transition-all ${
                      language === 'zh'
                        ? 'bg-[#00FF66]/15 text-[#00FF66] font-bold border border-[#00FF66]/30'
                        : 'text-gray-300 hover:bg-[#121E17] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇨🇳</span>
                      <span>中文 (Mandarin)</span>
                    </span>
                    {language === 'zh' && <Check className="w-3.5 h-3.5 text-[#00FF66]" />}
                  </button>

                  <button
                    onClick={() => {
                      setLanguage('en');
                      setShowLangMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-mono rounded-xl transition-all mt-1 ${
                      language === 'en'
                        ? 'bg-[#00FF66]/15 text-[#00FF66] font-bold border border-[#00FF66]/30'
                        : 'text-gray-300 hover:bg-[#121E17] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇺🇸</span>
                      <span>English (US)</span>
                    </span>
                    {language === 'en' && <Check className="w-3.5 h-3.5 text-[#00FF66]" />}
                  </button>
                </div>
              )}
            </div>

            {/* Mint $ROBS Button */}
            {onOpenRobsMintModal && (
              <button
                onClick={onOpenRobsMintModal}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-extrabold text-[#070B08] bg-[#00FF66] hover:bg-[#00CC52] border border-[#00FF66] rounded-xl transition-all shadow-[0_0_15px_rgba(0,255,102,0.4)] hover:scale-105 active:scale-95 animate-pulse"
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span className="hidden sm:inline">Mint $ROBS</span>
                <span className="sm:hidden">$ROBS</span>
              </button>
            )}

            {/* Buy RSC Direct Link */}
            <a
              href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold text-gray-200 bg-[#0D140F] hover:bg-[#00FF66]/20 border border-[#00FF66]/30 hover:border-[#00FF66] hover:text-[#00FF66] rounded-xl transition-all"
              title={t.buyRSCLong}
            >
              <ShoppingCart className="w-3.5 h-3.5 text-[#00FF66]" />
              <span className="hidden sm:inline">{t.buyRSC}</span>
              <ExternalLink className="w-3 h-3" />
            </a>


            {/* Wallet Integration Button */}
            {wallet.isConnected && wallet.address ? (
              <div className="relative">
                <button
                  onClick={() => setShowWalletMenu(!showWalletMenu)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0D140F] border border-[#00FF66]/40 hover:border-[#00FF66] text-white font-mono text-xs transition-all shadow-[0_0_10px_rgba(0,255,102,0.15)]"
                >
                  <div className="w-2 h-2 rounded-full bg-[#00FF66] animate-pulse"></div>
                  <span>{formatAddress(wallet.address)}</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-[#00FF66]/20 text-[#00FF66] rounded font-bold">
                    {wallet.balanceRSC.toLocaleString(undefined, { minimumFractionDigits: 1 })} RSC
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {/* Dropdown Menu */}
                {showWalletMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-[#0D140F] border border-[#00FF66]/30 rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="p-2.5 bg-[#070B08] rounded-xl border border-[#00FF66]/15 mb-3">
                      <p className="text-[10px] text-gray-400 uppercase font-mono">{t.connectedWallet}</p>
                      <p className="text-xs font-mono font-bold text-white truncate">{wallet.address}</p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#00FF66]/10 text-xs">
                        <span className="text-gray-400">RSC Test Token:</span>
                        <span className="text-[#00FF66] font-bold font-mono">{wallet.balanceRSC.toLocaleString()} RSC</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <button
                        onClick={() => {
                          onClaimFaucet();
                          setShowWalletMenu(false);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-[#00FF66] hover:bg-[#00FF66]/10 rounded-xl transition-all"
                      >
                        <span className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5" /> {t.claimFaucet}
                        </span>
                        <span className="text-[10px] font-bold bg-[#00FF66]/20 px-1.5 py-0.5 rounded">+500</span>
                      </button>

                      <button
                        onClick={() => {
                          onDisconnectWallet();
                          setShowWalletMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-mono text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                      >
                        {t.disconnectWallet}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenWalletModal}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-xs font-bold hover:bg-[#00CC52] transition-all shadow-[0_0_20px_rgba(0,255,102,0.35)] active:scale-95"
              >
                <Wallet className="w-4 h-4" />
                <span>{t.connectWallet}</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white bg-[#0D140F] border border-[#00FF66]/20 rounded-xl"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-2 space-y-2 border-t border-[#00FF66]/15 animate-in fade-in">
            
            {/* Mobile Language Selector */}
            <div className="p-3 bg-[#0D140F] rounded-xl border border-[#00FF66]/20 flex items-center justify-between font-mono text-xs mb-2">
              <span className="text-gray-300 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00FF66]" /> {t.selectLanguage}:
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setLanguage('zh')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    language === 'zh'
                      ? 'bg-[#00FF66] text-[#070B08]'
                      : 'bg-[#070B08] text-gray-400 border border-[#00FF66]/20'
                  }`}
                >
                  🇨🇳 中文
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    language === 'en'
                      ? 'bg-[#00FF66] text-[#070B08]'
                      : 'bg-[#070B08] text-gray-400 border border-[#00FF66]/20'
                  }`}
                >
                  🇺🇸 English
                </button>
              </div>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-mono transition-all flex items-center justify-between ${
                  activeTab === item.id
                    ? 'bg-[#00FF66] text-[#070B08] font-bold'
                    : 'text-gray-300 hover:bg-[#0D140F]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[9px] bg-[#00FF66]/20 text-[#00FF66] rounded font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            <a
              href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 text-xs font-mono font-bold text-[#070B08] bg-[#00FF66] rounded-xl shadow-[0_0_12px_rgba(0,255,102,0.3)]"
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 fill-current" />
                <span>{t.buyRSCLong}</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://x.com/robinhood_rsc20"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-2.5 text-xs font-mono text-[#00FF66] bg-[#0D140F] border border-[#00FF66]/20 rounded-xl"
            >
              <span>{t.followX}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

