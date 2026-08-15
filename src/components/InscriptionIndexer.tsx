import React, { useState } from 'react';
import { IndexerToken, WalletState } from '../types';
import { Search, ExternalLink, HelpCircle, Flame, Sparkles, ChevronLeft, ChevronRight, ShieldCheck, Clock, Zap, RefreshCw } from 'lucide-react';

interface InscriptionIndexerProps {
  tokens: IndexerToken[];
  wallet: WalletState;
  onNavigateTab: (tab: string) => void;
  onOpenWalletModal: () => void;
  onOpenRobsMintModal: () => void;
  onOpenMilliMintModal: () => void;
  onRefreshOnChain?: () => void;
}

export const InscriptionIndexer: React.FC<InscriptionIndexerProps> = ({
  tokens,
  wallet,
  onNavigateTab,
  onOpenWalletModal,
  onOpenRobsMintModal,
  onOpenMilliMintModal,
  onRefreshOnChain
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'upcoming' | 'minting' | 'completed'>('all');
  const [selectedMintToken, setSelectedMintToken] = useState<IndexerToken | null>(null);
  const [page, setPage] = useState(1);
  const [goToPage, setGoToPage] = useState('');

  const filteredTokens = tokens.filter(token => {
    const matchesSearch =
      token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.protocol.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter =
      activeFilter === 'all' || token.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="py-10 bg-[#070B08] min-h-[850px] border-b border-[#00FF66]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#00FF66]/15 border border-[#00FF66]/40 text-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.25)]">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
                RSC-20 <span className="text-[#00FF66] neon-text-glow">Indexer</span>
              </h2>
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase bg-[#00FF66]/15 text-[#00FF66] border border-[#00FF66]/40 rounded-full">
                Live Protocol
              </span>
            </div>
            <p className="text-gray-400 text-xs font-mono mt-1">
              Robinhood Chain RSC-20 Token Inscription Indexer & Mint Tracker
            </p>
          </div>

          <div className="flex items-center gap-3">
            {onRefreshOnChain && (
              <button
                onClick={onRefreshOnChain}
                className="px-3 py-2 rounded-xl bg-[#0D140F] border border-[#00FF66]/30 text-xs font-mono text-[#00FF66] hover:bg-[#00FF66]/15 transition-all flex items-center gap-1.5 font-bold"
                title="Sync on-chain indexer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sync On-Chain</span>
              </button>
            )}
            <div className="px-3.5 py-2 rounded-xl bg-[#0D140F] border border-[#00FF66]/30 text-xs font-mono text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping" />
              <span className="text-gray-400">Status:</span>
              <span className="text-[#00FF66] font-bold">Mainnet Active</span>
            </div>
          </div>
        </div>

        {/* Toolbar: Search & Category Filters */}
        <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          {/* Search Field */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search token by ticker or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#070B08] border border-[#00FF66]/20 rounded-xl pl-10 pr-4 py-2 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF66] transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {(['all', 'upcoming', 'minting', 'completed'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono capitalize transition-all shrink-0 ${
                  activeFilter === filter
                    ? 'bg-[#00FF66] text-[#070B08] font-bold shadow-[0_0_12px_rgba(0,255,102,0.35)]'
                    : 'bg-[#070B08] text-gray-400 border border-[#00FF66]/20 hover:text-white hover:border-[#00FF66]/50'
                }`}
              >
                {filter === 'all' ? 'All Tokens' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Indexer Table Container */}
        <div className="bg-[#0B130E] border-2 border-[#00FF66]/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,255,102,0.1)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#00FF66]/20 bg-[#070B08]/80 text-gray-400 font-mono text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-bold">Name</th>
                  <th className="py-4 px-5 font-bold">Progress</th>
                  <th className="py-4 px-5 font-bold text-center sm:text-left">6h Mints</th>
                  <th className="py-4 px-5 font-bold text-center sm:text-left">Holders</th>
                  <th className="py-4 px-5 font-bold text-center sm:text-left">Transactions</th>
                  <th className="py-4 px-5 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#00FF66]/10 font-mono text-xs">
                {filteredTokens.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-500 font-mono">
                      No RSC-20 tokens found matching "{searchTerm}"
                    </td>
                  </tr>
                ) : (
                  filteredTokens.map((token, idx) => (
                    <tr
                      key={token.id}
                      className="hover:bg-[#121E17] transition-colors group"
                    >
                      {/* Name Column */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          {/* Token Avatar Icon */}
                          <div className="w-9 h-9 rounded-full bg-[#070B08] border border-[#00FF66]/40 flex items-center justify-center shrink-0 group-hover:border-[#00FF66] shadow-[0_0_10px_rgba(0,255,102,0.15)]">
                            {token.ticker === 'ROBS' ? (
                              <Flame className="w-5 h-5 text-[#00FF66] animate-pulse" />
                            ) : token.ticker === 'CATS' ? (
                              <Sparkles className="w-5 h-5 text-amber-300" />
                            ) : (
                              <HelpCircle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-white group-hover:text-[#00FF66] transition-colors">
                                {token.name}
                              </span>
                              <span className="px-1.5 py-0.2 text-[9px] font-bold text-[#00FF66] bg-[#00FF66]/15 border border-[#00FF66]/30 rounded">
                                {token.protocol}
                              </span>
                              {token.status === 'minting' && (
                                <span className="px-2 py-0.5 text-[9px] font-mono font-extrabold text-[#070B08] bg-[#00FF66] rounded-full uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(0,255,102,0.5)] animate-pulse">
                                  <Flame className="w-2.5 h-2.5 fill-current" />
                                  <span>Minting Live</span>
                                </span>
                              )}
                            </div>
                            {token.contractAddress && token.ticker !== 'ROBS' && (
                              <span className="text-[10px] text-gray-500 truncate block max-w-[120px] sm:max-w-none">
                                CA: {token.contractAddress.slice(0, 6)}...{token.contractAddress.slice(-4)}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Progress Column */}
                      <td className="py-4 px-5 min-w-[200px]">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#00FF66]">
                              {token.progressPercent > 0 && token.progressPercent < 0.01 ? '< 0.01' : token.progressPercent.toFixed(2)}%
                            </span>
                            <span className="text-[10px] font-mono text-gray-300 font-semibold">
                              {token.mintedAmount || (token.progressPercent > 0 ? Math.round((token.progressPercent / 100) * parseFloat(token.totalSupply.replace(/,/g, ''))).toLocaleString() : '0')} / {token.totalSupply}
                            </span>
                          </div>
                          {/* Progress Bar Track */}
                          <div className="w-full h-2 rounded-full bg-[#070B08] border border-[#00FF66]/30 overflow-hidden relative shadow-[inset_0_0_6px_rgba(0,0,0,0.8)]">
                            <div
                              className="h-full bg-gradient-to-r from-[#00FF66] via-[#A3FFCA] to-[#00CC52] transition-all duration-500 rounded-full shadow-[0_0_12px_rgba(0,255,102,0.9)]"
                              style={{ width: `${Math.max(token.progressPercent, token.status === 'minting' ? 0.5 : 0)}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* 6h Mints Column */}
                      <td className="py-4 px-5 text-gray-200 font-bold">
                        {token.mints6h.toLocaleString()}
                      </td>

                      {/* Holders Column */}
                      <td className="py-4 px-5 text-gray-200 font-bold">
                        {token.holders.toLocaleString()}
                      </td>

                      {/* Transactions Column */}
                      <td className="py-4 px-5 text-gray-200 font-bold">
                        {token.transactions.toLocaleString()}
                      </td>

                      {/* Action Column */}
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Trade Button */}
                          {token.ticker !== 'MILLI' && (
                          <a
                            href={token.tradeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-[#070B08] hover:bg-[#00FF66]/15 text-gray-200 hover:text-[#00FF66] border border-[#00FF66]/30 hover:border-[#00FF66] font-bold text-xs transition-all flex items-center gap-1 shadow-sm"
                          >
                            <span>Trade</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          )}

                          {/* Mint / Upcoming Button */}
                          {token.status === 'upcoming' ? (
                            <button
                              onClick={() => {
                                if (token.ticker === 'ROBS') {
                                  onOpenRobsMintModal();
                                } else if (token.ticker === 'MILLI') {
                                  onOpenMilliMintModal();
                                } else {
                                  setSelectedMintToken(token);
                                }
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#0D140F] hover:bg-[#121E17] text-amber-300 border border-amber-500/30 hover:border-amber-400 font-bold text-xs transition-all flex items-center gap-1 shadow-sm"
                            >
                              <Clock className="w-3.5 h-3.5 text-amber-400" />
                              <span>{token.launchTime === 'TBA' ? 'TBA' : 'Upcoming'}</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                if (token.ticker === 'ROBS') {
                                  onOpenRobsMintModal();
                                } else if (token.ticker === 'MILLI') {
                                  onOpenMilliMintModal();
                                } else {
                                  setSelectedMintToken(token);
                                }
                              }}
                              className="px-3.5 py-1.5 rounded-lg bg-[#00FF66] hover:bg-[#00CC52] text-[#070B08] font-bold text-xs transition-all shadow-[0_0_12px_rgba(0,255,102,0.35)] hover:scale-105 active:scale-95 flex items-center gap-1"
                            >
                              {token.ticker === 'ROBS' && <Flame className="w-3.5 h-3.5 fill-current" />}
                              <span>Mint</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Bottom Navigation & Pagination Bar (matching screenshot) */}
          <div className="p-4 bg-[#070B08] border-t border-[#00FF66]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-gray-400">
            {/* Page Buttons */}
            <div className="flex items-center gap-1">
              <button
                disabled={page <= 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 disabled:opacity-40 disabled:hover:border-[#00FF66]/20 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-lg bg-[#00FF66] text-[#070B08] font-bold shadow-[0_0_10px_rgba(0,255,102,0.3)]">
                1
              </button>
              <button className="w-8 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all">
                2
              </button>
              <button className="w-8 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all">
                3
              </button>
              <button className="w-8 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all">
                4
              </button>
              <button className="w-8 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all">
                5
              </button>
              <span className="px-1 text-gray-500">...</span>
              <button className="px-2.5 h-8 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all">
                33558
              </button>
              <button
                onClick={() => setPage(p => p + 1)}
                className="p-1.5 rounded-lg bg-[#0D140F] border border-[#00FF66]/20 hover:border-[#00FF66] text-gray-300 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Jump To Page & Total Items */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span>Go to</span>
                <input
                  type="text"
                  value={goToPage}
                  onChange={(e) => setGoToPage(e.target.value)}
                  placeholder="Page"
                  className="w-16 bg-[#0D140F] border border-[#00FF66]/20 rounded-lg px-2 py-1 text-center text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              <button className="text-[#00FF66] hover:underline font-bold flex items-center gap-1">
                <span>View more</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Mint Details Popup Modal */}
      {selectedMintToken && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#0D140F] border-2 border-[#00FF66] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-[0_0_50px_rgba(0,255,102,0.3)] relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedMintToken(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-xl bg-[#070B08] border border-[#00FF66]/20"
            >
              ✕
            </button>

            {/* Token Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#00FF66]/20 border border-[#00FF66] flex items-center justify-center text-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.3)]">
                {selectedMintToken.ticker === 'ROBS' ? <Flame className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
              </div>
              <div>
                <h3 className="text-xl font-bold font-mono text-white flex items-center gap-2">
                  <span>${selectedMintToken.ticker}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/40 font-mono">
                    {selectedMintToken.protocol}
                  </span>
                </h3>
                <p className="text-xs font-mono text-gray-400">{selectedMintToken.description}</p>
              </div>
            </div>

            {/* Token Specifications */}
            <div className="space-y-3 font-mono text-xs bg-[#070B08] p-4 rounded-2xl border border-[#00FF66]/20 mb-6">
              <div className="flex justify-between text-gray-300">
                <span className="text-gray-400">Total Supply:</span>
                <span className="font-bold text-white">{selectedMintToken.totalSupply}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span className="text-gray-400">Limit Per Mint:</span>
                <span className="font-bold text-white">{selectedMintToken.limitPerMint}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span className="text-gray-400">Progress:</span>
                <span className="font-bold text-[#00FF66]">{selectedMintToken.progressPercent.toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span className="text-gray-400">Mint Status:</span>
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedMintToken.launchTime || 'Upcoming'}
                </span>
              </div>
              {selectedMintToken.ticker === 'ROBS' && (
                <div className="pt-2 border-t border-[#00FF66]/15 text-emerald-400 text-[11px] leading-relaxed">
                  🔥 <strong>RSC Burn Requirement:</strong> Minting $ROBS burns RSC tokens. Holds &gt;= 500k $RSC unlocks 1-hour VIP early access.
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3">
              {selectedMintToken.ticker !== 'MILLI' && (
              <a
                href={selectedMintToken.tradeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#070B08] hover:bg-[#121E17] border border-[#00FF66] text-[#00FF66] font-mono text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5"
              >
                <span>Buy $RSC / Trade</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              )}

              <button
                disabled={selectedMintToken.ticker !== 'ROBS' && selectedMintToken.ticker !== 'MILLI'}
                onClick={() => {
                  const tokenToMint = selectedMintToken;
                  setSelectedMintToken(null);
                  if (tokenToMint?.ticker === 'ROBS') {
                    onOpenRobsMintModal();
                  } else if (tokenToMint?.ticker === 'MILLI') {
                    onOpenMilliMintModal();
                  }
                }}
                className={`flex-1 py-3 px-4 rounded-xl font-mono text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 ${
                  ['ROBS', 'MILLI'].includes(selectedMintToken.ticker)
                    ? 'bg-[#00FF66] hover:bg-[#00CC52] text-[#070B08] shadow-[0_0_20px_rgba(0,255,102,0.4)]'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                }`}
              >
                {selectedMintToken.ticker === 'ROBS' ? (
                  <>
                    <Flame className="w-4 h-4 fill-current" />
                    <span>Mint $ROBS Mainnet</span>
                  </>
                ) : selectedMintToken.ticker === 'MILLI' ? (
                  <>
                    <Sparkles className="w-4 h-4 fill-current text-white" />
                    <span>Mint $MILLI Mainnet</span>
                  </>
                ) : (
                  <span>Minting TBA</span>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
