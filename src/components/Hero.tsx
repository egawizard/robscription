import React, { useState, useEffect } from 'react';
import { IndexerStats } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Zap, Shield, Cpu, ExternalLink, Activity, ArrowRight, Layers, Sparkles, ShoppingCart, TrendingUp, Flame, ShieldCheck, Clock, Calendar } from 'lucide-react';

interface HeroProps {
  stats: IndexerStats;
  onNavigateTab: (tab: string) => void;
  onOpenReviewModal: () => void;
  onOpenRobsMintModal: () => void;
  onOpenMilliMintModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ stats, onNavigateTab, onOpenReviewModal, onOpenRobsMintModal, onOpenMilliMintModal }) => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 cyber-grid border-b border-[#00FF66]/20">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] radial-glow pointer-events-none opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Section */}
        <div className="flex justify-center mb-10 max-w-5xl mx-auto">
          <img 
            src="https://files.catbox.moe/yslmw7.jpg" 
            alt="ROBS x SushiSwap" 
            className="w-full rounded-2xl border-2 border-[#00FF66]/20 shadow-[0_0_40px_rgba(0,255,102,0.15)] object-cover aspect-[3/1] sm:aspect-auto"
          />
        </div>

        {/* PROMINENT LIVE MINTING BANNER FOR $ROBS */}
        <div className="mb-10 max-w-4xl mx-auto">
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#0E1A13] via-[#09140D] to-[#060B08] border-2 border-[#00FF66] shadow-[0_0_50px_rgba(0,255,102,0.35)] overflow-hidden text-center flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Ambient Lighting */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-[#00FF66]/20 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#00FF66]/10 blur-2xl pointer-events-none rounded-full" />
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#00FF66]/10 blur-2xl pointer-events-none rounded-full" />

            <div className="relative z-10 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF66]/20 border border-[#00FF66] text-xs font-mono font-extrabold text-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.3)] animate-pulse mb-3">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>MINTING LIVE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white mt-1">
                FIRST RSC-20 MINT: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-[#A3FFCA] to-[#00CC52] neon-text-glow">$ROBS</span>
              </h2>
              <p className="text-sm font-mono text-gray-300 mt-2">
                Minting is now officially open! Burn $RSC to mint $ROBS on Robinhood Chain Mainnet.
              </p>
            </div>

            <div className="relative z-10 shrink-0 w-full sm:w-auto flex flex-col gap-3">
              <button
                onClick={onOpenRobsMintModal}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#00FF66] hover:bg-[#00CC52] text-black font-mono text-lg font-black transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:scale-105"
              >
                <Flame className="w-5 h-5 fill-current" />
                <span>MINT $ROBS NOW</span>
              </button>
              
              <a
                href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070B08] border border-[#00FF66]/40 text-[#00FF66] font-mono text-sm font-bold hover:bg-[#00FF66]/10 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Buy $RSC to Mint</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        {/* PROMINENT LIVE MINTING BANNER FOR $MILLI */}
        <div className="mb-10 max-w-4xl mx-auto">
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#0E1A1A] via-[#091414] to-[#060B0B] border-2 border-[#0099FF] shadow-[0_0_50px_rgba(0,153,255,0.35)] overflow-hidden text-center flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Ambient Lighting */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-[#0099FF]/20 blur-3xl pointer-events-none rounded-full" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#0099FF]/10 blur-2xl pointer-events-none rounded-full" />
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#0099FF]/10 blur-2xl pointer-events-none rounded-full" />

            <div className="relative z-10 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0099FF]/20 border border-[#0099FF] text-xs font-mono font-extrabold text-[#0099FF] shadow-[0_0_15px_rgba(0,153,255,0.3)] animate-pulse mb-3">
                <Sparkles className="w-4 h-4 text-[#0099FF]" />
                <span>FREE MINT LIVE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white mt-1">
                SECOND TOKEN: <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0099FF] via-[#66C2FF] to-[#007acc] neon-text-glow">$MILLI</span>
              </h2>
              <p className="text-sm font-mono text-gray-300 mt-2">
                Supply: 500K • 1 Token/Mint • Max 1000x/Wallet • Free Mint<br/>
                <span className="text-[10px] text-gray-500 break-all">CA: 0x211f03ACa1F0D096D56ba277A4B13a95E177f1Bc</span>
              </p>
            </div>

            <div className="relative z-10 shrink-0 w-full sm:w-auto flex flex-col gap-3">
              <button
                onClick={onOpenMilliMintModal}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0099FF] hover:bg-[#007acc] text-black font-mono text-lg font-black transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,153,255,0.4)] hover:scale-105"
              >
                <Sparkles className="w-5 h-5 fill-current" />
                <span>MINT $MILLI NOW</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-mono leading-tight">
            {t.heroTitleLine1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF66] via-[#A3FFCA] to-[#00CC52] neon-text-glow">
              {t.heroTitleLine2}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>

          {/* Buy RSC Direct Trade Announcement Banner */}
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-[#00FF66]/50 via-[#A3FFCA]/30 to-[#00FF66]/50 max-w-2xl w-full shadow-[0_0_20px_rgba(0,255,102,0.25)]">
            <div className="bg-[#0D140F] px-5 py-3.5 rounded-xl border border-[#00FF66]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-[#00FF66]/20 text-[#00FF66] rounded-lg">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-white block">{t.tradingLiveText}</span>
                  <span className="text-gray-400 text-[11px]">CA: 0xE44946965bBc759399c42b5e5a8FbD24408B66B0</span>
                </div>
              </div>

              <a
                href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#00FF66] text-[#070B08] font-bold rounded-lg hover:bg-[#00CC52] transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(0,255,102,0.4)] shrink-0"
              >
                <ShoppingCart className="w-3.5 h-3.5 fill-current" />
                <span>{t.buyRSC}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenRobsMintModal}
              className="px-6 py-3.5 rounded-xl bg-[#00FF66] hover:bg-[#00CC52] text-black font-mono text-sm font-black flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:scale-105"
            >
              <Flame className="w-5 h-5 fill-current" />
              <span>Mint $ROBS</span>
            </button>

            <a
              href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#0D140F] border border-[#00FF66]/50 text-[#00FF66] hover:bg-[#00FF66]/15 font-mono text-sm font-bold transition-all flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4 fill-current" />
              <span>{t.buyRSC}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={() => onNavigateTab('explorer')}
              className="px-6 py-3.5 rounded-xl bg-[#0D140F] border border-[#00FF66]/40 hover:border-[#00FF66] text-white font-mono text-sm font-bold transition-all hover:bg-[#121E17] flex items-center gap-2"
            >
              <Activity className="w-4 h-4 text-[#00FF66]" />
              <span>{t.exploreExplorer}</span>
            </button>

            <button
              onClick={() => onNavigateTab('whitelist')}
              className="px-6 py-3.5 rounded-xl bg-[#0D140F]/80 border border-[#00FF66]/20 hover:border-[#00FF66]/60 text-gray-200 hover:text-white font-mono text-sm font-medium transition-all flex items-center gap-2"
            >
              <span>{t.getEarlyPass}</span>
              <ArrowRight className="w-4 h-4 text-[#00FF66]" />
            </button>
          </div>

          {/* Prominent RSC Utility & VIP Early Access Feature Box */}
          <div className="pt-6 text-left max-w-3xl mx-auto">
            <div className="relative p-6 sm:p-8 rounded-3xl bg-[#0B130E]/90 border-2 border-[#00FF66] shadow-[0_0_35px_rgba(0,255,102,0.25)] overflow-hidden">
              {/* Ambient Glow */}
              <div className="absolute -top-20 -right-20 w-56 h-56 bg-[#00FF66]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-[#00FF66]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Header Pill & Title */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-[#00FF66]/30 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/50 shadow-[0_0_15px_rgba(0,255,102,0.3)]">
                    <Flame className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-xl font-bold font-mono text-white tracking-wide flex items-center gap-2">
                      <span>{t.rscUtilityTitle}</span>
                    </h2>
                    <p className="text-[11px] text-[#00FF66] font-mono">Robinhood Chain RSC-20 Protocol Core Utility</p>
                  </div>
                </div>

                <a
                  href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-xs font-bold hover:bg-[#00CC52] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,102,0.35)] shrink-0 hover:scale-105 active:scale-95"
                >
                  <ShoppingCart className="w-3.5 h-3.5 fill-current" />
                  <span>Buy $RSC on Sushi</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Two Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Burn Mechanism */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#070B08] border border-[#00FF66]/30 hover:border-[#00FF66]/70 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/15 border border-[#00FF66]/40 text-[#00FF66] font-mono text-[11px] font-bold mb-3">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      <span>{t.rscUtilityBadge1}</span>
                    </div>
                    <p className="text-sm text-gray-200 font-sans leading-relaxed font-semibold">
                      {t.rscUtilityBurnText}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#00FF66]/15 flex items-center justify-between text-xs font-mono text-gray-400">
                    <span>Protocol Mechanism</span>
                    <span className="text-[#00FF66] font-bold">Deflationary Burn 🔥</span>
                  </div>
                </div>

                {/* VIP Early Access & 100x Max */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#070B08] border border-[#00FF66]/30 hover:border-[#00FF66]/70 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/15 border border-[#00FF66]/40 text-[#00FF66] font-mono text-[11px] font-bold mb-3">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00FF66]" />
                      <span>{t.rscUtilityBadge2}</span>
                    </div>
                    <p className="text-sm text-gray-200 font-sans leading-relaxed font-semibold">
                      {t.rscUtilityVipText}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#00FF66]/15 flex items-center justify-between text-xs font-mono text-gray-400">
                    <span>Min Hold: <strong className="text-white">500,000 $RSC</strong></span>
                    <span className="text-[#00FF66] font-bold">1 Hour Early • 100x Max</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Live Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          
          <div className="p-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66]/40 transition-all">
            <div className="flex items-center justify-between text-gray-400 text-xs font-mono mb-1">
              <span>{t.metricTotalInscriptions}</span>
              <Layers className="w-4 h-4 text-[#00FF66]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">
              {stats.totalInscriptions.toLocaleString()}
            </div>
            <p className="text-[10px] text-[#00FF66] font-mono mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66]"></span> {t.metricLiveInscribing}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66]/40 transition-all">
            <div className="flex items-center justify-between text-gray-400 text-xs font-mono mb-1">
              <span>{t.metricAvgGas}</span>
              <Zap className="w-4 h-4 text-[#00FF66]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">
              &lt; 0.0001 RSC
            </div>
            <p className="text-[10px] text-gray-400 font-mono mt-1">
              ~ $0.00002 USD / tx
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66]/40 transition-all">
            <div className="flex items-center justify-between text-gray-400 text-xs font-mono mb-1">
              <span>{t.metricBlockHeight}</span>
              <Cpu className="w-4 h-4 text-[#00FF66]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">
              #{stats.blockHeight.toLocaleString()}
            </div>
            <p className="text-[10px] text-[#00FF66] font-mono mt-1">
              Robinhood Chain
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66]/40 transition-all">
            <div className="flex items-center justify-between text-gray-400 text-xs font-mono mb-1">
              <span>{t.metricNetworkSpeed}</span>
              <Activity className="w-4 h-4 text-[#00FF66]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-white">
              {stats.tps} <span className="text-xs text-gray-400">TPS</span>
            </div>
            <p className="text-[10px] text-[#00FF66] font-mono mt-1">
              {t.metricSubsecond}
            </p>
          </div>

          <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66]/40 transition-all">
            <div className="flex items-center justify-between text-gray-400 text-xs font-mono mb-1">
              <span>{t.metricIndexerStatus}</span>
              <Shield className="w-4 h-4 text-[#00FF66]" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#00FF66]">
              {stats.indexerUptime}
            </div>
            <p className="text-[10px] text-gray-400 font-mono mt-1">
              {t.metricRustEngine}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

