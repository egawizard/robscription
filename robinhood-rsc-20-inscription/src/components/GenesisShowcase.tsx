import React, { useState, useEffect } from 'react';
import { GenesisTokenDetails } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Lock, Bell, Sparkles, ExternalLink, ShieldAlert, Vote, CheckCircle, Clock, ShoppingCart } from 'lucide-react';

interface GenesisShowcaseProps {
  genesisToken: GenesisTokenDetails;
  onNavigateTab: (tab: string) => void;
}

export const GenesisShowcase: React.FC<GenesisShowcaseProps> = ({ genesisToken, onNavigateTab }) => {
  const { t } = useLanguage();

  // Countdown Timer state to August 16, 2026
  const calculateTimeLeft = () => {
    const targetDate = Date.UTC(2026, 7, 16, 3, 0, 0); // August 16, 2026 03:00:00 UTC
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  // Ticker vote count simulation
  const [tickerVotes, setTickerVotes] = useState({
    '$RSC': 4280,
    '$ROBIN': 3910,
    '$HOOD': 2840,
    '$FEATHER': 1590
  });
  const [votedTicker, setVotedTicker] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVote = (ticker: string) => {
    if (votedTicker === ticker) return;
    setTickerVotes(prev => ({
      ...prev,
      [ticker as keyof typeof prev]: prev[ticker as keyof typeof prev] + 1
    }));
    setVotedTicker(ticker);
  };

  return (
    <section className="py-16 bg-[#070B08] border-b border-[#00FF66]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5" /> {t.genesisTag}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
              {t.genesisTitle} <span className="text-[#00FF66] neon-text-glow">{t.genesisDetailsTba}</span>
            </h2>
            <p className="text-gray-400 text-sm mt-1 max-w-2xl font-sans">
              {t.genesisDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://x.com/robinhood_rsc20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D140F] border border-[#00FF66]/40 hover:border-[#00FF66] text-[#00FF66] font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,255,102,0.2)]"
            >
              <Bell className="w-4 h-4" />
              <span>{t.enableNotifications}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Main Genesis Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Feature Card */}
          <div className="lg:col-span-7 bg-[#0D140F] border border-[#00FF66]/30 rounded-3xl p-6 sm:p-8 neon-bg-glow relative overflow-hidden">
            
            <div className="flex items-center justify-between pb-6 border-b border-[#00FF66]/15">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#070B08] border-2 border-[#00FF66] flex items-center justify-center neon-border shadow-[0_0_20px_rgba(0,255,102,0.3)] overflow-hidden p-1.5">
                  <img src="https://files.catbox.moe/jmte8i.jpg" alt="Genesis Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold font-mono text-white">ROBINMAP</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/40">
                      GENESIS #001
                    </span>
                  </div>
                  <p className="text-xs font-mono text-gray-400">{t.genesisCardSub}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono text-gray-400 block">{t.statusLabel}</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold border border-[#00FF66]/30">
                  <Lock className="w-3 h-3" /> {t.genesisStatusText}
                </span>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="my-6 p-5 rounded-2xl bg-[#070B08] border border-[#00FF66]/20">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
                <span className="flex items-center gap-1.5 text-white font-bold">
                  <Clock className="w-4 h-4 text-[#00FF66]" /> {t.countdownTitle}
                </span>
                <span className="text-[#00FF66]">{t.countdownChain}</span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-[#0D140F] p-3 rounded-xl border border-[#00FF66]/20">
                  <span className="text-2xl font-extrabold font-mono text-[#00FF66] block">{timeLeft.days}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-mono">{t.days}</span>
                </div>
                <div className="bg-[#0D140F] p-3 rounded-xl border border-[#00FF66]/20">
                  <span className="text-2xl font-extrabold font-mono text-[#00FF66] block">{timeLeft.hours}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-mono">{t.hours}</span>
                </div>
                <div className="bg-[#0D140F] p-3 rounded-xl border border-[#00FF66]/20">
                  <span className="text-2xl font-extrabold font-mono text-[#00FF66] block">{timeLeft.minutes}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-mono">{t.mins}</span>
                </div>
                <div className="bg-[#0D140F] p-3 rounded-xl border border-[#00FF66]/20">
                  <span className="text-2xl font-extrabold font-mono text-[#00FF66] block">{timeLeft.seconds}</span>
                  <span className="text-[10px] text-gray-400 uppercase font-mono">{t.secs}</span>
                </div>
              </div>
            </div>

            {/* Parameters Specs Table */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="col-span-2 p-5 bg-[#070B08] rounded-xl border border-[#00FF66]/30 font-sans text-gray-300 text-xs sm:text-sm leading-relaxed space-y-4">
                <p>
                  <strong className="text-[#00FF66] font-mono text-base">ROBINMAP Genesis</strong>
                </p>
                <p>
                  ROBINMAP is a 10,000-piece generative NFT collection natively built on Robinhood Chain. Each piece is algorithmically derived from real genesis block hashes, making it a permanent, verifiable artifact of the chain's own history &mdash; not just generative art for art's sake. Distribution is protected by a whale-resistant claiming mechanism, ensuring the collection is spread fairly across genuine holders rather than concentrated in a handful of wallets.
                </p>
                <p>
                  ROBINMAP Genesis minting is completely free &mdash; but access is earned, not given. To qualify, holders must meet both requirements: a minimum of 500,000 $RSC and a minimum of 1,000 $ROBS. This ensures Genesis holders are established participants in the RSC-20 ecosystem, not opportunistic newcomers.
                </p>
                <p>
                  ROBINMAP Genesis is more than a collectible &mdash; it's a permanent revenue-sharing instrument. Genesis holders receive 70% of all RSC-20 ecosystem revenue, indefinitely. This is not a limited promotional period; it is a core, permanent feature of the collection. As the RSC-20 ecosystem grows &mdash; through future inscriptions, minting fees, and protocol activity &mdash; Genesis holders share directly in that growth.
                </p>
                <p>
                  ROBINMAP isn't designed to be flipped. It's designed to be held &mdash; a long-term stake in the future of the RSC-20 ecosystem, reserved for those who built with us from the beginning.
                </p>
              </div>
              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15">
                <span className="text-gray-400 block mb-1">{t.totalSupply}</span>
                <span className="text-white font-bold text-sm">10,000</span>
              </div>
              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15">
                <span className="text-gray-400 block mb-1">{t.limitPerMint}</span>
                <span className="text-white font-bold text-sm">TBA</span>
              </div>
              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15">
                <span className="text-gray-400 block mb-1">{t.protocolMintFee}</span>
                <span className="text-[#00FF66] font-bold text-sm">{t.freeGas}</span>
              </div>
              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15">
                <span className="text-gray-400 block mb-1">{t.networkStandard}</span>
                <span className="text-white font-bold text-sm">{t.rsc20Standard}</span>
              </div>
            </div>

          </div>

          {/* Right Community Ticker Voting / Preview Module */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-white font-mono font-bold text-base mb-2">
                <Vote className="w-5 h-5 text-[#00FF66]" />
                <span>{t.voteTitle}</span>
              </div>
              <p className="text-xs text-gray-400 mb-4 font-sans">
                {t.voteDesc}
              </p>

              <div className="space-y-3">
                {Object.entries(tickerVotes).map(([ticker, votes]) => {
                  const voteNum = Number(votes);
                  const totalVotes = (Object.values(tickerVotes) as number[]).reduce((a: number, b: number) => a + b, 0);
                  const percentage = totalVotes > 0 ? Math.round((voteNum / totalVotes) * 100) : 0;
                  const isSelected = votedTicker === ticker;

                  return (
                    <button
                      key={ticker}
                      onClick={() => handleVote(ticker)}
                      className={`w-full p-3 rounded-2xl border text-left transition-all relative overflow-hidden font-mono ${
                        isSelected
                          ? 'border-[#00FF66] bg-[#00FF66]/15 shadow-[0_0_15px_rgba(0,255,102,0.2)]'
                          : 'border-[#00FF66]/20 bg-[#070B08] hover:border-[#00FF66]/50'
                      }`}
                    >
                      {/* Percentage Fill Bar */}
                      <div
                        className="absolute top-0 left-0 bottom-0 bg-[#00FF66]/10 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />

                      <div className="relative z-10 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{ticker}</span>
                          {isSelected && <CheckCircle className="w-3.5 h-3.5 text-[#00FF66]" />}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">{votes.toLocaleString()} votes</span>
                          <span className="font-bold text-[#00FF66]">{percentage}%</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 text-[11px] font-mono text-gray-400 flex items-center justify-between">
                <span>{t.totalCommunitySignals} {((Object.values(tickerVotes) as number[]).reduce((a: number, b: number) => a + b, 0)).toLocaleString()}</span>
                <span className="text-[#00FF66]">{t.updatedLive}</span>
              </div>
            </div>

            {/* Verification Notice */}
            <div className="p-4 rounded-2xl bg-[#070B08] border border-yellow-500/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                <strong className="text-yellow-400 font-mono">{t.antiScamWarningTitle}</strong> {t.antiScamWarningText}<a href="https://x.com/robinhood_rsc20" target="_blank" rel="noreferrer" className="text-[#00FF66] underline font-bold">@robinhood_rsc20</a>{t.antiScamWarningTextEnd}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

