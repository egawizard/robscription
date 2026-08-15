import React, { useState, useEffect } from 'react';
import { InscriptionTx, IndexerStats } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Activity, Search, Filter, RefreshCw, Copy, Check, Terminal } from 'lucide-react';

interface LiveExplorerProps {
  transactions: InscriptionTx[];
  stats: IndexerStats;
  onSelectTx: (tx: InscriptionTx) => void;
}

export const LiveExplorer: React.FC<LiveExplorerProps> = ({ transactions, stats, onSelectTx }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOpFilter, setSelectedOpFilter] = useState<'all' | 'mint' | 'deploy' | 'transfer'>('all');
  const [isAutoLive, setIsAutoLive] = useState(true);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [selectedTxForJson, setSelectedTxForJson] = useState<InscriptionTx | null>(null);

  // Filter transactions
  const filteredTxs = transactions.filter(tx => {
    const matchesSearch = 
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.blockNumber.toString().includes(searchTerm);
    
    const matchesOp = selectedOpFilter === 'all' || tx.op === selectedOpFilter;

    return matchesSearch && matchesOp;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const opFilterLabel = (op: 'all' | 'mint' | 'deploy' | 'transfer') => {
    if (op === 'all') return t.filterAll;
    if (op === 'mint') return t.filterMint;
    if (op === 'deploy') return t.filterDeploy;
    return t.filterTransfer;
  };

  return (
    <section className="py-12 bg-[#070B08] min-h-[800px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Explorer Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#00FF66] animate-pulse" />
              <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                {t.explorerTitle} <span className="text-[#00FF66]">{t.explorerTitleHighlight}</span>
              </h2>
            </div>
            <p className="text-gray-400 text-xs font-mono mt-1">
              {t.explorerDesc}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAutoLive(!isAutoLive)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono border transition-all ${
                isAutoLive
                  ? 'bg-[#00FF66]/10 border-[#00FF66] text-[#00FF66] shadow-[0_0_10px_rgba(0,255,102,0.2)]'
                  : 'bg-[#0D140F] border-gray-700 text-gray-400'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoLive ? 'animate-spin' : ''}`} />
              <span>{isAutoLive ? t.liveStreamingOn : t.livePaused}</span>
            </button>

            <div className="px-3.5 py-2 rounded-xl bg-[#0D140F] border border-[#00FF66]/30 text-xs font-mono text-white">
              {t.block}: <span className="text-[#00FF66] font-bold">#{stats.blockHeight}</span>
            </div>
          </div>
        </div>

        {/* Explorer Search & Filter Bar */}
        <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#070B08] border border-[#00FF66]/20 rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#00FF66] transition-all"
            />
          </div>

          {/* Op Filter Tabs */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#00FF66]" /> {t.filterLabel}
            </span>
            {(['all', 'mint', 'deploy', 'transfer'] as const).map(op => (
              <button
                key={op}
                onClick={() => setSelectedOpFilter(op)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all ${
                  selectedOpFilter === op
                    ? 'bg-[#00FF66] text-[#070B08] font-bold shadow-[0_0_10px_rgba(0,255,102,0.3)]'
                    : 'bg-[#070B08] text-gray-300 hover:text-white border border-[#00FF66]/15'
                }`}
              >
                {opFilterLabel(op)}
              </button>
            ))}
          </div>

        </div>

        {/* Live Transaction Table */}
        <div className="bg-[#0D140F] border border-[#00FF66]/20 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#070B08] text-gray-400 border-b border-[#00FF66]/20 uppercase">
                <tr>
                  <th className="py-3.5 px-4">{t.thTxHash}</th>
                  <th className="py-3.5 px-4">{t.thBlock}</th>
                  <th className="py-3.5 px-4">{t.thOperation}</th>
                  <th className="py-3.5 px-4">{t.thTicker}</th>
                  <th className="py-3.5 px-4">{t.thAmount}</th>
                  <th className="py-3.5 px-4">{t.thFrom}</th>
                  <th className="py-3.5 px-4">{t.thCalldata}</th>
                  <th className="py-3.5 px-4 text-right">{t.thAge}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#00FF66]/10 text-gray-200">
                {filteredTxs.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-gray-500 font-mono">
                      {t.noMatchingTxs}
                    </td>
                  </tr>
                ) : (
                  filteredTxs.map((tx) => (
                    <tr 
                      key={tx.id}
                      className="hover:bg-[#121E17] transition-colors cursor-pointer group"
                      onClick={() => setSelectedTxForJson(tx)}
                    >
                      {/* Hash */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#00FF66] font-bold group-hover:underline">
                            {tx.hash.slice(0, 10)}...{tx.hash.slice(-4)}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(tx.hash, tx.id);
                            }}
                            className="text-gray-500 hover:text-[#00FF66] p-1"
                            title="Copy TX Hash"
                          >
                            {copiedHash === tx.id ? <Check className="w-3 h-3 text-[#00FF66]" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                      </td>

                      {/* Block */}
                      <td className="py-3.5 px-4 text-gray-400">
                        #{tx.blockNumber}
                      </td>

                      {/* Operation Badge */}
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${
                          tx.op === 'mint'
                            ? 'bg-[#00FF66]/15 text-[#00FF66] border border-[#00FF66]/40'
                            : tx.op === 'deploy'
                            ? 'bg-purple-500/15 text-purple-400 border border-purple-500/40'
                            : 'bg-blue-500/15 text-blue-400 border border-blue-500/40'
                        }`}>
                          {tx.op}
                        </span>
                      </td>

                      {/* Ticker */}
                      <td className="py-3.5 px-4 font-bold text-white">
                        ${tx.ticker}
                      </td>

                      {/* Amount */}
                      <td className="py-3.5 px-4 text-white font-bold">
                        {tx.amount}
                      </td>

                      {/* From Address */}
                      <td className="py-3.5 px-4 text-gray-400">
                        {tx.from}
                      </td>

                      {/* Calldata Preview */}
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-1 bg-[#070B08] rounded text-[11px] text-[#00FF66] border border-[#00FF66]/20 font-mono truncate max-w-[180px] inline-block">
                          {tx.rawCalldata}
                        </span>
                      </td>

                      {/* Timestamp */}
                      <td className="py-3.5 px-4 text-right text-gray-400 text-[11px]">
                        {tx.timestamp}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-[#070B08] border-t border-[#00FF66]/15 flex items-center justify-between text-xs font-mono text-gray-400">
            <span>{t.showingLogs} {filteredTxs.length} {t.showingLogsSuffix}</span>
            <span className="text-[#00FF66]">{t.indexerLatency}</span>
          </div>
        </div>

        {/* JSON Inspector Modal */}
        {selectedTxForJson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
            <div className="bg-[#0D140F] border border-[#00FF66]/40 rounded-3xl max-w-xl w-full p-6 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-[#00FF66]/20">
                <div className="flex items-center gap-2 text-white font-mono font-bold text-base">
                  <Terminal className="w-5 h-5 text-[#00FF66]" />
                  <span>{t.calldataInspectorTitle}</span>
                </div>
                <button
                  onClick={() => setSelectedTxForJson(null)}
                  className="text-gray-400 hover:text-white p-1 text-xl font-mono"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-3 font-mono text-xs">
                <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/20 space-y-1">
                  <div className="flex justify-between text-gray-400">
                    <span>TX Hash:</span>
                    <span className="text-[#00FF66]">{selectedTxForJson.hash}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>{t.metricBlockHeight}:</span>
                    <span className="text-white">#{selectedTxForJson.blockNumber}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>{t.gasPaid}</span>
                    <span className="text-white">{selectedTxForJson.gasFee}</span>
                  </div>
                </div>

                <p className="text-gray-300 font-bold">{t.utf8PayloadTitle}</p>
                <div className="p-4 bg-[#070B08] rounded-xl border border-[#00FF66]/30 text-[#00FF66] font-mono text-xs overflow-x-auto">
                  <pre>{JSON.stringify(JSON.parse(selectedTxForJson.rawCalldata), null, 2)}</pre>
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <button
                    onClick={() => handleCopy(selectedTxForJson.rawCalldata, 'calldata')}
                    className="flex items-center gap-1.5 px-3 py-2 bg-[#00FF66]/10 text-[#00FF66] rounded-xl font-bold hover:bg-[#00FF66]/20 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copyJsonCalldata}</span>
                  </button>

                  <button
                    onClick={() => setSelectedTxForJson(null)}
                    className="px-4 py-2 bg-[#00FF66] text-[#070B08] font-bold rounded-xl hover:bg-[#00CC52]"
                  >
                    {t.closeInspector}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

