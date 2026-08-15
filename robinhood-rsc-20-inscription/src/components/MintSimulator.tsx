import React, { useState } from 'react';
import { WalletState, InscriptionTx } from '../types';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { Zap, Play, Terminal, CheckCircle2, Copy, Check } from 'lucide-react';

interface MintSimulatorProps {
  wallet: WalletState;
  onOpenWalletModal: () => void;
  onAddTransaction: (tx: InscriptionTx) => void;
  onClaimFaucet: () => void;
}

export const MintSimulator: React.FC<MintSimulatorProps> = ({
  wallet,
  onOpenWalletModal,
  onAddTransaction,
  onClaimFaucet
}) => {
  const { t } = useLanguage();
  const [opType, setOpType] = useState<'mint' | 'deploy' | 'transfer' | 'custom'>('mint');
  const [ticker, setTicker] = useState('ROBS');
  const [amount, setAmount] = useState('100');
  const [maxSupply, setMaxSupply] = useState('21000000');
  const [mintLimit, setMintLimit] = useState('100');
  const [recipient, setRecipient] = useState('');
  const [customJson, setCustomJson] = useState('{\n  "p": "rsc-20",\n  "op": "mint",\n  "tick": "robs",\n  "amt": "100"\n}');
  
  const [isMinting, setIsMinting] = useState(false);
  const [mintSuccessTx, setMintSuccessTx] = useState<InscriptionTx | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Generate real-time JSON calldata
  const getGeneratedPayload = () => {
    if (opType === 'custom') return customJson;

    if (opType === 'mint') {
      return JSON.stringify({
        p: 'rsc-20',
        op: 'mint',
        tick: ticker.toLowerCase(),
        amt: amount
      }, null, 2);
    }

    if (opType === 'deploy') {
      return JSON.stringify({
        p: 'rsc-20',
        op: 'deploy',
        tick: ticker.toLowerCase(),
        max: maxSupply,
        lim: mintLimit
      }, null, 2);
    }

    return JSON.stringify({
      p: 'rsc-20',
      op: 'transfer',
      tick: ticker.toLowerCase(),
      amt: amount,
      to: recipient || '0x71C...8f2D'
    }, null, 2);
  };

  // Convert JSON to hex calldata string
  const getHexCalldata = () => {
    try {
      const payloadStr = getGeneratedPayload();
      let hex = '0x';
      for (let i = 0; i < payloadStr.length; i++) {
        hex += payloadStr.charCodeAt(i).toString(16).padStart(2, '0');
      }
      return hex;
    } catch {
      return '0xinvalid_json';
    }
  };

  const handleSimulateInscribe = () => {
    if (!wallet.isConnected || !wallet.address) {
      onOpenWalletModal();
      return;
    }

    if (wallet.balanceRSC < 0.001) {
      alert(t.insufficientBalanceMsg);
      onClaimFaucet();
      return;
    }

    setIsMinting(true);
    setMintSuccessTx(null);

    // Simulate Robinhood Chain block confirmation time (1.2s)
    setTimeout(() => {
      const newTx: InscriptionTx = {
        id: `tx-${Date.now()}`,
        hash: `0xrh${Math.random().toString(16).substring(2, 42)}`,
        blockNumber: 1482095 + Math.floor(Math.random() * 5),
        timestamp: 'Just now',
        from: `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`,
        to: opType === 'transfer' && recipient ? `${recipient.slice(0, 6)}...${recipient.slice(-4)}` : '0x000...0000',
        op: opType === 'custom' ? 'mint' : opType,
        ticker: ticker.toUpperCase(),
        amount: amount,
        gasFee: '0.00012 RSC',
        rawCalldata: getGeneratedPayload().replace(/\s+/g, ''),
        status: 'confirmed'
      };

      onAddTransaction(newTx);
      setMintSuccessTx(newTx);
      setIsMinting(false);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00FF66', '#ffffff', '#00CC52', '#042F18']
      });
    }, 1200);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getGeneratedPayload());
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="py-16 bg-[#070B08] border-b border-[#00FF66]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono font-bold mb-3 border border-[#00FF66]/30">
            <Zap className="w-3.5 h-3.5 fill-current" /> {t.simulatorPill}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
            {t.simulatorTitle} <span className="text-[#00FF66]">{t.simulatorTitleHighlight}</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 font-sans">
            {t.simulatorDesc}
          </p>
        </div>

        {/* Playground Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Controls Form */}
          <div className="lg:col-span-6 bg-[#0D140F] border border-[#00FF66]/30 rounded-3xl p-6 sm:p-8 neon-bg-glow">
            
            {/* Op Type Selector Tabs */}
            <div className="mb-6">
              <label className="text-xs font-mono text-gray-400 uppercase block mb-2">{t.selectOpType}</label>
              <div className="grid grid-cols-4 gap-2">
                {(['mint', 'deploy', 'transfer', 'custom'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setOpType(type)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-mono uppercase font-bold transition-all ${
                      opType === type
                        ? 'bg-[#00FF66] text-[#070B08] shadow-[0_0_15px_rgba(0,255,102,0.3)]'
                        : 'bg-[#070B08] text-gray-300 hover:text-white border border-[#00FF66]/20'
                    }`}
                  >
                    {type === 'custom' ? t.customTab : type}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Inputs based on OpType */}
            <div className="space-y-4">
              
              {opType !== 'custom' ? (
                <>
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-1">{t.tokenTickerName}</label>
                    <input
                      type="text"
                      value={ticker}
                      onChange={(e) => setTicker(e.target.value.toUpperCase())}
                      placeholder={t.tickerPlaceholder}
                      className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                    />
                  </div>

                  {opType === 'mint' && (
                    <div>
                      <label className="text-xs font-mono text-gray-400 block mb-1">{t.mintAmountLabel}</label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                      />
                    </div>
                  )}

                  {opType === 'deploy' && (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-mono text-gray-400 block mb-1">{t.maxSupplyLabel}</label>
                        <input
                          type="number"
                          value={maxSupply}
                          onChange={(e) => setMaxSupply(e.target.value)}
                          className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-gray-400 block mb-1">{t.limitPerMintLabel}</label>
                        <input
                          type="number"
                          value={mintLimit}
                          onChange={(e) => setMintLimit(e.target.value)}
                          className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                        />
                      </div>
                    </div>
                  )}

                  {opType === 'transfer' && (
                    <>
                      <div>
                        <label className="text-xs font-mono text-gray-400 block mb-1">{t.transferAmountLabel}</label>
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-mono text-gray-400 block mb-1">{t.recipientAddressLabel}</label>
                        <input
                          type="text"
                          placeholder="0x..."
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00FF66]"
                        />
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div>
                  <label className="text-xs font-mono text-gray-400 block mb-1">{t.rawJsonPayloadLabel}</label>
                  <textarea
                    rows={6}
                    value={customJson}
                    onChange={(e) => setCustomJson(e.target.value)}
                    className="w-full bg-[#070B08] border border-[#00FF66]/30 rounded-xl p-3 text-xs font-mono text-[#00FF66] focus:outline-none focus:border-[#00FF66]"
                  />
                </div>
              )}

              {/* Network & Gas Estimate Banner */}
              <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/20 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">{t.estimatedGasOverhead}</span>
                <span className="text-[#00FF66] font-bold">~ 0.00012 RSC ($0.00002)</span>
              </div>

              {/* Action Button */}
              <button
                onClick={handleSimulateInscribe}
                disabled={isMinting}
                className="w-full py-4 rounded-xl bg-[#00FF66] text-[#070B08] font-mono text-sm font-bold hover:bg-[#00CC52] transition-all shadow-[0_0_20px_rgba(0,255,102,0.35)] flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {isMinting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#070B08] border-t-transparent rounded-full animate-spin" />
                    <span>{t.inscribingButton}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{wallet.isConnected ? t.inscribeTestTxButton : t.connectAndInscribeButton}</span>
                  </>
                )}
              </button>

            </div>

          </div>

          {/* Right Live Code Output & Inscription Inspector */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Real-time Generated JSON Card */}
            <div className="bg-[#0D140F] border border-[#00FF66]/30 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-[#ffffff] font-mono font-bold text-sm">
                  <Terminal className="w-4 h-4 text-[#00FF66]" />
                  <span>{t.generatedCalldataTitle}</span>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-xs font-mono text-[#00FF66] hover:underline"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? t.copiedBtn : t.copyBtn}</span>
                </button>
              </div>

              <div className="p-4 bg-[#070B08] rounded-xl border border-[#00FF66]/20 font-mono text-xs text-[#00FF66] overflow-x-auto">
                <pre>{getGeneratedPayload()}</pre>
              </div>

              <div className="mt-4">
                <span className="text-[11px] font-mono text-gray-400 block mb-1">{t.encodedHexLabel}</span>
                <div className="p-3 bg-[#070B08] rounded-xl border border-[#00FF66]/15 font-mono text-[10px] text-gray-300 break-all max-h-24 overflow-y-auto">
                  {getHexCalldata()}
                </div>
              </div>
            </div>

            {/* Inscription Success Alert */}
            {mintSuccessTx && (
              <div className="p-6 bg-[#0D140F] border-2 border-[#00FF66] rounded-3xl neon-border-strong animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00FF66] shrink-0 mt-0.5" />
                  <div className="space-y-2 font-mono text-xs">
                    <p className="text-white font-bold text-sm">
                      {t.inscriptionConfirmedTitle}
                    </p>
                    <p className="text-gray-300">
                      TX Hash: <span className="text-[#00FF66]">{mintSuccessTx.hash}</span>
                    </p>
                    <p className="text-gray-400">
                      {t.thBlock}: #{mintSuccessTx.blockNumber} • {t.gasPaid} {mintSuccessTx.gasFee}
                    </p>
                    <p className="text-[#00FF66] font-bold text-[11px] pt-1">
                      {t.successfullyIndexedMsg}
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

