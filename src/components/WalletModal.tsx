import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Wallet, ShieldCheck } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (walletName: string, realAddress?: string) => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose, onConnect }) => {
  const { t } = useLanguage();
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);

  if (!isOpen) return null;

  const wallets = [
    {
      id: 'robinhood',
      name: 'Robinhood Wallet',
      description: t.robinhoodWalletDesc,
      badge: t.recommended,
      color: 'border-[#00FF66] bg-[#00FF66]/10'
    },
    {
      id: 'metamask',
      name: 'MetaMask',
      description: t.metaMaskDesc,
      color: 'border-orange-500/30'
    },
    {
      id: 'rabby',
      name: 'Rabby Wallet',
      description: t.rabbyDesc,
      color: 'border-blue-500/30'
    },
    {
      id: 'okx',
      name: 'OKX Web3 Wallet',
      description: t.okxDesc,
      color: 'border-purple-500/30'
    }
  ];

  const handleSelect = async (walletId: string, walletName: string) => {
    setConnectingWallet(walletId);

    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_requestAccounts'
        });

        if (accounts && accounts.length > 0) {
          onConnect(walletName, accounts[0]);
          setConnectingWallet(null);
          onClose();
          return;
        }
      }
    } catch (err) {
      console.warn('Wallet connect cancelled or error:', err);
    }

    // Fallback simulated connect if no extension or user cancelled
    setTimeout(() => {
      onConnect(walletName);
      setConnectingWallet(null);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0D140F] border border-[#00FF66]/40 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
        
        <div className="flex items-center justify-between pb-4 border-b border-[#00FF66]/20">
          <div className="flex items-center gap-2 text-white font-mono font-bold text-base">
            <Wallet className="w-5 h-5 text-[#00FF66]" />
            <span>{t.walletModalTitle}</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl font-mono p-1"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-gray-400 font-mono mt-3 mb-6">
          {t.walletModalDesc}
        </p>

        <div className="space-y-3 font-mono">
          {wallets.map((w) => (
            <button
              key={w.id}
              onClick={() => handleSelect(w.id, w.name)}
              disabled={connectingWallet !== null}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                w.badge
                  ? 'border-[#00FF66] bg-[#00FF66]/10 hover:bg-[#00FF66]/20 shadow-[0_0_15px_rgba(0,255,102,0.15)]'
                  : 'border-[#00FF66]/20 bg-[#070B08] hover:border-[#00FF66]'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm group-hover:text-[#00FF66] transition-colors">
                    {w.name}
                  </span>
                  {w.badge && (
                    <span className="px-2 py-0.5 text-[9px] font-extrabold bg-[#00FF66] text-[#070B08] rounded uppercase">
                      {w.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-400 font-sans mt-0.5">{w.description}</p>
              </div>

              {connectingWallet === w.id ? (
                <div className="w-4 h-4 border-2 border-[#00FF66] border-t-transparent rounded-full animate-spin" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-[#00FF66] opacity-60 group-hover:opacity-100" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#00FF66]/15 flex items-center justify-between text-[11px] font-mono text-gray-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00FF66]" /> {t.chainIdText}
          </span>
          <span className="text-[#00FF66]">{t.autoSwitchText}</span>
        </div>

      </div>
    </div>
  );
};
