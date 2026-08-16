import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { MILLI_CONTRACT_ADDRESS, MILLI_ABI } from '../contracts/milliContract';
import { ROBINHOOD_CHAIN_EXPLORER } from '../contracts/robsContract';
import { WalletState } from '../types';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { Flame, ShieldCheck, Sparkles, Zap, ExternalLink, CheckCircle2, AlertCircle, ShoppingCart, RefreshCw, Layers, Clock, Loader2 } from 'lucide-react';



interface MilliRealMintModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
  onOpenWalletModal: () => void;
  onMintSuccess?: (txHash: string) => void;
}

export const MilliRealMintModal: React.FC<MilliRealMintModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onOpenWalletModal,
  onMintSuccess
}) => {
  const { t } = useLanguage();

  const [totalSupply, setTotalSupply] = useState<string>('0');
  const [userMintsCount, setUserMintsCount] = useState<number>(0);
  const [protocolFee, setProtocolFee] = useState<bigint>(ethers.parseEther("0.000013"));
  
  const [loadingStats, setLoadingStats] = useState<boolean>(false);
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // NOTE: 'rpc.robinhoodchain.com' does not resolve — it is not a real Robinhood
  // Chain endpoint. Use the official mainnet RPC + a public fallback (no API key),
  // and never depend on window.ethereum here so stats load real-time for everyone,
  // connected or not.
  const MILLI_RPC_URLS = [
    'https://rpc.mainnet.chain.robinhood.com', // official Robinhood Chain mainnet RPC
    'https://rpc.arrowrpc.com'                 // public fallback, no key required
  ];

  const getMilliReadOnlyContract = (rpcUrl: string) => {
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    return new ethers.Contract(MILLI_CONTRACT_ADDRESS, MILLI_ABI, provider);
  };

  const fetchOnChainData = async () => {
    try {
      setLoadingStats(true);

      let probedTotalMints: bigint | null = null;
      let milliContractReadOnly: ethers.Contract | null = null;
      let lastError: unknown = null;

      // Try each configured RPC in order until one responds successfully.
      for (const rpcUrl of MILLI_RPC_URLS) {
        try {
          const candidate = getMilliReadOnlyContract(rpcUrl);
          probedTotalMints = await candidate.totalMints();
          milliContractReadOnly = candidate;
          lastError = null;
          break;
        } catch (e) {
          lastError = e;
          console.warn(`[$MILLI] RPC failed (${rpcUrl}):`, (e as any)?.shortMessage || (e as any)?.message || e);
        }
      }

      if (!milliContractReadOnly) {
        console.warn('[$MILLI] All RPC endpoints failed, could not fetch on-chain stats.', lastError);
        setLoadingStats(false);
        return;
      }
      
      try {
        let totalMints = 0;
        try {
          if (probedTotalMints === null) throw new Error('totalMints unavailable');
          totalMints = Number(probedTotalMints);
        } catch(e) {
          const ts = await milliContractReadOnly.totalSupply();
          if (ts > BigInt(500000)) {
            totalMints = Math.floor(parseFloat(ethers.formatUnits(ts, 18)));
          } else {
            totalMints = parseInt(ts.toString());
          }
        }
        
        setTotalSupply(totalMints.toString());

        try {
          const fee = await milliContractReadOnly.PROTOCOL_FEE();
          setProtocolFee(fee);
        } catch (feeError) {
          console.warn("Could not fetch PROTOCOL_FEE", feeError);
          setProtocolFee(ethers.parseEther("0.000013")); // Hardcoded exact fee from contract
        }

        if (wallet.address) {
          try {
            const userMints = await milliContractReadOnly.mintsPerWallet(wallet.address);
            setUserMintsCount(Number(userMints));
          } catch (e) {
            console.warn("Could not fetch mintsPerWallet");
          }
        }
      } catch (err) {
        console.error("Failed to read MILLI contract stats", err);
      } finally {
        setLoadingStats(false);
      }
    } catch (error) {
      console.error('Error fetching on-chain MILLI stats:', error);
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchOnChainData();
      const interval = setInterval(fetchOnChainData, 10000);
      return () => clearInterval(interval);
    } else {
      setTxHash(null);
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  }, [isOpen, wallet.isConnected, wallet.address]);

  const isSoldOut = parseInt(totalSupply) >= 500000;
  const isMaxMintReached = userMintsCount >= 1000;

  const handleMintMilli = async () => {
    if (!window.ethereum || !wallet.address) return;
    try {
      setIsMinting(true);
      setErrorMessage(null);
      setSuccessMessage(null);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const milliContract = new ethers.Contract(MILLI_CONTRACT_ADDRESS, MILLI_ABI, signer);

      const tx = await milliContract.mint({ value: protocolFee });
      setTxHash(tx.hash);
      
      await tx.wait();

      setSuccessMessage('🎉 1 $MILLI minted successfully on Robinhood Chain Mainnet!');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00FF66', '#00CC52', '#FFFFFF']
      });

      setUserMintsCount(prev => prev + 1);
      
      if (onMintSuccess) {
        onMintSuccess(tx.hash);
      }
    } catch (err: any) {
      console.error('Mint $MILLI failed:', err);
      let errMsg = "Minting failed. Please try again.";
      if (err.reason) errMsg = err.reason;
      else if (err.message) errMsg = err.message;
      setErrorMessage(errMsg);
    } finally {
      setIsMinting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in overflow-y-auto">
      <div className="bg-[#0D140F] border-2 border-[#0099FF] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-[0_0_60px_rgba(0,153,255,0.35)] relative text-left">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-xl bg-[#070B08] border border-[#0099FF]/30 transition-all"
        >
          ✕
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 rounded-2xl bg-[#0099FF]/20 border border-[#0099FF] text-[#0099FF] shadow-[0_0_20px_rgba(0,153,255,0.3)]">
            <Sparkles className="w-8 h-8 animate-pulse text-[#0099FF]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black font-mono text-white tracking-tight">
                Mint <span className="text-[#0099FF]">$MILLI</span>
              </h2>
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-[#0099FF] text-[#070B08] rounded-full uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(0,153,255,0.5)] animate-pulse">
                <Flame className="w-3 h-3" />
                <span>Live</span>
              </span>
            </div>
            <p className="text-xs font-mono text-gray-400 mt-0.5">
              Community Token on Robinhood Chain
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs mb-6">
          <div className="p-3.5 rounded-2xl bg-[#070B08] border border-[#0099FF]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Total Supply</span>
            <span className="text-sm font-extrabold text-white mt-1">
              {parseFloat(totalSupply).toLocaleString()} / 500K
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#070B08] border border-[#0099FF]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Mint Amount</span>
            <span className="text-sm font-extrabold text-[#0099FF] mt-1">
              1 MILLI / Mint
            </span>
          </div>
          <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-[#070B08] border border-[#0099FF]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Your Mints Limit</span>
            <span className="text-sm font-extrabold text-[#0099FF] mt-1">
              {wallet.isConnected ? `${userMintsCount} / 1000` : '0 / 1000'}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#070B08] border border-[#0099FF]/30 font-mono text-xs space-y-2.5 mb-6">
          <div className="flex justify-between items-center text-gray-300">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#0099FF]" />
              <span>Mint Fee:</span>
            </span>
            <span className="font-bold text-[#0099FF]">Free Mint</span>
          </div>
          <div className="flex justify-between items-center text-gray-300">
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#0099FF]" />
              <span>Contract:</span>
            </span>
            <span className="font-bold text-gray-400 break-all">{MILLI_CONTRACT_ADDRESS}</span>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 font-mono text-xs flex items-start gap-2.5 mb-4">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="break-all">{errorMessage}</div>
          </div>
        )}

        {successMessage && (
          <div className="p-3.5 rounded-2xl bg-[#0099FF]/15 border border-[#0099FF]/50 text-[#0099FF] font-mono text-xs flex items-start gap-2.5 mb-4">
            <CheckCircle2 className="w-4 h-4 text-[#0099FF] shrink-0 mt-0.5" />
            <div>
              <p>{successMessage}</p>
              {txHash && (
                <a
                  href={`${ROBINHOOD_CHAIN_EXPLORER}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-xs underline font-bold flex items-center gap-1 text-white hover:text-[#0099FF]"
                >
                  <span>View Transaction on Robinhood Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {!wallet.isConnected ? (
          <button
            onClick={onOpenWalletModal}
            className="w-full py-4 rounded-2xl bg-[#0099FF] hover:bg-[#007acc] text-[#070B08] font-mono font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(0,153,255,0.4)] flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Connect EVM Wallet</span>
          </button>
        ) : isSoldOut ? (
          <button disabled className="w-full py-4 rounded-2xl bg-red-950/50 border border-red-500/50 text-red-500 font-mono font-bold text-sm cursor-not-allowed">
            SOLD OUT
          </button>
        ) : isMaxMintReached ? (
          <button disabled className="w-full py-4 rounded-2xl bg-[#0D140F] border border-[#0099FF]/20 text-[#0099FF]/50 font-mono font-bold text-sm cursor-not-allowed">
            Max Mints Reached (1000/1000)
          </button>
        ) : (
          <button
            onClick={handleMintMilli}
            disabled={isMinting}
            className="w-full py-4 rounded-2xl bg-[#0099FF] hover:bg-[#007acc] text-[#070B08] font-mono font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(0,153,255,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isMinting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 fill-current" />}
            <span>Mint 1 $MILLI Now</span>
          </button>
        )}
      </div>
    </div>
  );
};
