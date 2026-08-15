import React, { useState } from 'react';
import { WhitelistPass } from '../types';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { Sparkles, Shield, Share2, Ticket } from 'lucide-react';

interface EarlyPassWhitelistProps {
  onPassGenerated?: (pass: WhitelistPass) => void;
}

export const EarlyPassWhitelist: React.FC<EarlyPassWhitelistProps> = () => {
  const { t } = useLanguage();
  const [xHandle, setXHandle] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState<WhitelistPass | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!xHandle || !walletAddress) {
      alert(t.pleaseEnterHandleAndWallet);
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const generatedPass: WhitelistPass = {
        passId: `#RSC-${Math.floor(1000 + Math.random() * 9000)}`,
        xHandle: xHandle.startsWith('@') ? xHandle : `@${xHandle}`,
        walletAddress,
        tier: 'Genesis Pioneer',
        mintRights: 'Priority Whitelist Mint Spot #1',
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      setPass(generatedPass);
      setIsGenerating(false);

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00FF66', '#A3FFCA', '#00CC52', '#ffffff']
      });
    }, 1000);
  };

  const getShareTweetUrl = () => {
    if (!pass) return 'https://x.com/robinhood_rsc20';
    const text = encodeURIComponent(
      `Just claimed my RSC-20 Genesis Pioneer Pass ${pass.passId} on Robinhood Chain! 🚀\n\nThe first inscription protocol is coming soon to @robinhood_rsc20.\n\nJoin the whitelist:`
    );
    return `https://twitter.com/intent/tweet?text=${text}&url=https://x.com/robinhood_rsc20`;
  };

  return (
    <section className="py-16 bg-[#070B08] min-h-[700px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold mb-3 border border-[#00FF66]/30">
            <Ticket className="w-3.5 h-3.5" /> {t.vipPill}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            {t.vipTitle} <span className="text-[#00FF66]">{t.vipTitleHighlight}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 font-sans">
            {t.vipDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Form Side */}
          <div className="lg:col-span-6 bg-[#0D140F] border border-[#00FF66]/30 rounded-3xl p-6 sm:p-8 neon-bg-glow">
            
            <form onSubmit={handleGeneratePass} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1">{t.xHandleLabel}</label>
                <input
                  type="text"
                  required
                  placeholder="@your_handle"
                  value={xHandle}
                  onChange={(e) => setXHandle(e.target.value)}
                  className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1">{t.walletAddressLabel}</label>
                <input
                  type="text"
                  required
                  placeholder="0x..."
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-gray-400 block mb-1">{t.emailLabel}</label>
                <input
                  type="email"
                  placeholder="your.name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15 text-xs font-mono text-gray-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#00FF66] shrink-0" />
                <span>{t.passSnapshotNote}</span>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-4 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-sm font-bold hover:bg-[#00CC52] transition-all shadow-[0_0_20px_rgba(0,255,102,0.35)] flex items-center justify-center gap-2 active:scale-95"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#070B08] border-t-transparent rounded-full animate-spin" />
                    <span>{t.mintingVipPassBtn}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 fill-current" />
                    <span>{t.generatePassBtn}</span>
                  </>
                )}
              </button>
            </form>

          </div>

          {/* Right Holographic VIP Pass Card Preview */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            <div className="w-full max-w-md bg-gradient-to-br from-[#0D140F] via-[#121E17] to-[#070B08] border-2 border-[#00FF66] rounded-3xl p-6 sm:p-8 neon-border-strong relative overflow-hidden shadow-[0_0_35px_rgba(0,255,102,0.25)]">
              
              {/* Top Watermark / Badge */}
              <div className="flex items-center justify-between pb-6 border-b border-[#00FF66]/20">
                <div className="flex items-center gap-2">
                  <img src="https://files.catbox.moe/wsfepb.png" alt="RSC-20 Logo" className="w-6 h-6 object-contain" />
                  <span className="font-mono font-bold text-white text-lg">ROBINHOOD CHAIN</span>
                </div>
                <span className="px-2.5 py-1 bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/40 rounded-full font-mono text-[10px] font-extrabold uppercase">
                  {pass ? pass.tier : 'GENESIS VIP PASS'}
                </span>
              </div>

              {/* Card Body */}
              <div className="my-8 space-y-4 font-mono">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase block">{t.passIdLabel}</span>
                  <span className="text-3xl font-extrabold text-[#00FF66] neon-text-glow">
                    {pass ? pass.passId : '#RSC-????'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block">{t.holderHandleLabel}</span>
                    <span className="text-white font-bold truncate block">
                      {pass ? pass.xHandle : '@your_x_handle'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block">{t.statusLabel}</span>
                    <span className="text-[#00FF66] font-bold block">
                      {pass ? t.whitelistedStatus : t.unclaimedStatus}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-gray-400 uppercase block">{t.walletAllocationLabel}</span>
                  <span className="text-gray-200 text-xs truncate block font-mono">
                    {pass ? pass.walletAddress : '0x0000000000000000000000000000000000000000'}
                  </span>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[#00FF66]/20 flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span>RSC-20 PROTOCOL</span>
                <span>{pass ? pass.createdAt : 'ROBINHOOD CHAIN 2026'}</span>
              </div>

            </div>

            {/* Share CTA if pass exists */}
            {pass && (
              <div className="mt-6 w-full max-w-md space-y-3">
                <a
                  href={getShareTweetUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-xs font-bold hover:bg-[#00CC52] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,255,102,0.3)]"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{t.sharePassPrefix} {pass.passId} {t.sharePassSuffix}</span>
                </a>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

