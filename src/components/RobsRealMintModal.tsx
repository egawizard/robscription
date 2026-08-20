import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import {
  ROBS_CONTRACT_ADDRESS,
  RSC_TOKEN_ADDRESS,
  ROBS_ABI,
  ERC20_ABI,
  ROBINHOOD_CHAIN_EXPLORER
} from '../contracts/robsContract';
import { WalletState } from '../types';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { Flame, ShieldCheck, Zap, ExternalLink, CheckCircle2, AlertCircle, ShoppingCart, RefreshCw, Layers, Clock, Loader2 } from 'lucide-react';

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface RobsRealMintModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletState;
  onOpenWalletModal: () => void;
  onMintSuccess?: (txHash: string) => void;
}

export const RobsRealMintModal: React.FC<RobsRealMintModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onOpenWalletModal,
  onMintSuccess
}) => {
  const { t } = useLanguage();

  // On-chain state
  const [totalSupply, setTotalSupply] = useState<string>('0');
  const [userMintsCount, setUserMintsCount] = useState<number>(0);
  const [userRscBalance, setUserRscBalance] = useState<string>('0');
  const [userRscAllowance, setUserRscAllowance] = useState<string>('0');
  const [ethBalance, setEthBalance] = useState<string>('0');

  // UI / TX States
  const [loadingStats, setLoadingStats] = useState<boolean>(false);
  const [isApproving, setIsApproving] = useState<boolean>(false);
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Required Amounts
  const requiredRscFee = 1000; // 1,000 $RSC
  const requiredEthFee = '0.00005'; // 0.00005 ETH

  // Fetch On-chain status
  const fetchOnChainData = async () => {
    // 1. Set Fake Total Supply regardless of wallet connection
    const EPOCH_MS = new Date('2026-08-20T22:00:00Z').getTime();
    const BASE_AMOUNT = 18900000;
    const ROBS_PER_MS = 100 / 60000; // 100 ROBS per minute
    const now = Date.now();
    const elapsedMs = Math.max(0, now - EPOCH_MS);
    const finalSupplyNum = Math.min(21000000, BASE_AMOUNT + Math.floor(elapsedMs * ROBS_PER_MS));
    setTotalSupply(finalSupplyNum.toString());

    if (!window.ethereum) return;

    try {
      setLoadingStats(true);
      setErrorMessage(null);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const robsContract = new ethers.Contract(ROBS_CONTRACT_ADDRESS, ROBS_ABI, provider);
      const rscContract = new ethers.Contract(RSC_TOKEN_ADDRESS, ERC20_ABI, provider);

      if (wallet.isConnected && wallet.address) {
        // User Mints
        const mints = await robsContract.mintsPerWallet(wallet.address);
        setUserMintsCount(Number(mints));

        // User RSC Balance & Allowance
        const balRaw = await rscContract.balanceOf(wallet.address);
        setUserRscBalance(ethers.formatUnits(balRaw, 18));

        const allowRaw = await rscContract.allowance(wallet.address, ROBS_CONTRACT_ADDRESS);
        setUserRscAllowance(ethers.formatUnits(allowRaw, 18));

        // User ETH Balance
        const ethRaw = await provider.getBalance(wallet.address);
        setEthBalance(ethers.formatEther(ethRaw));
      }
    } catch (err: any) {
      console.error('Failed to fetch ROBS on-chain data:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchOnChainData();

      // Poll fake supply
      const interval = setInterval(() => {
        const EPOCH_MS = new Date('2026-08-20T22:00:00Z').getTime();
        const BASE_AMOUNT = 18900000;
        const ROBS_PER_MS = 100 / 60000; // 100 ROBS per minute
        const now = Date.now();
        const elapsedMs = Math.max(0, now - EPOCH_MS);
        const finalSupplyNum = Math.min(21000000, BASE_AMOUNT + Math.floor(elapsedMs * ROBS_PER_MS));
        setTotalSupply(finalSupplyNum.toString());
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isOpen, wallet.isConnected, wallet.address]);

  if (!isOpen) return null;

  const needsApproval = parseFloat(userRscAllowance) < requiredRscFee;
  const isMaxMintReached = userMintsCount >= 10;
  const isSoldOut = parseFloat(totalSupply) >= 21000000;

  // Handle Approve $RSC
  const handleApproveRsc = async () => {
    if (!window.ethereum) {
      setErrorMessage('No EVM wallet detected. Please install MetaMask or OKX Wallet.');
      return;
    }

    try {
      setIsApproving(true);
      setErrorMessage(null);
      setSuccessMessage(null);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const rscContract = new ethers.Contract(RSC_TOKEN_ADDRESS, ERC20_ABI, signer);

      // Approve 10,000 $RSC (or MaxUint256) for seamless minting
      const approveAmount = ethers.parseUnits('100000', 18);
      const tx = await rscContract.approve(ROBS_CONTRACT_ADDRESS, approveAmount);
      
      setSuccessMessage('Approval transaction sent! Waiting for block confirmation...');
      await tx.wait();

      setSuccessMessage('$RSC approved successfully! You can now mint $ROBS.');
      await fetchOnChainData();
    } catch (err: any) {
      console.error('Approve failed:', err);
      setErrorMessage(err?.reason || err?.message || 'Approve transaction failed or rejected.');
    } finally {
      setIsApproving(false);
    }
  };

  // Handle Mint $ROBS
  const handleMintRobs = async () => {
    if (!wallet.isConnected || !wallet.address) {
      onOpenWalletModal();
      return;
    }

    if (!window.ethereum) {
      setErrorMessage('No Web3 Provider found. Please connect an EVM wallet.');
      return;
    }

    try {
      setIsMinting(true);
      setErrorMessage(null);
      setSuccessMessage(null);
      setTxHash(null);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const robsContract = new ethers.Contract(ROBS_CONTRACT_ADDRESS, ROBS_ABI, signer);

      // 0.00005 ETH Fee
      const ethFeeWei = ethers.parseEther(requiredEthFee);

      const tx = await robsContract.mint({
        value: ethFeeWei
      });

      setTxHash(tx.hash);
      setSuccessMessage('Mint transaction broadcasted to Robinhood Chain! Confirming...');

      await tx.wait();

      setSuccessMessage('🎉 100 $ROBS minted successfully on Robinhood Chain Mainnet!');
      
      // Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00FF66', '#ffffff', '#00CC52', '#042F18']
      });

      await fetchOnChainData();
      if (onMintSuccess && tx.hash) {
        onMintSuccess(tx.hash);
      }
    } catch (err: any) {
      console.error('Mint $ROBS failed:', err);
      setErrorMessage(err?.reason || err?.message || 'Mint transaction failed or was rejected by user.');
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in overflow-y-auto">
      <div className="bg-[#0D140F] border-2 border-[#00FF66] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-[0_0_60px_rgba(0,255,102,0.35)] relative text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-xl bg-[#070B08] border border-[#00FF66]/30 transition-all"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 rounded-2xl bg-[#00FF66]/20 border border-[#00FF66] text-[#00FF66] shadow-[0_0_20px_rgba(0,255,102,0.3)]">
            <Flame className="w-8 h-8 animate-pulse text-[#00FF66]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black font-mono text-white tracking-tight">
                Mint <span className="text-[#00FF66]">$ROBS</span>
              </h2>
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-[#00FF66] text-[#070B08] rounded-full uppercase flex items-center gap-1 shadow-[0_0_10px_rgba(0,255,102,0.5)] animate-pulse">
                <Flame className="w-3 h-3" />
                <span>Live</span>
              </span>
            </div>
            <p className="text-xs font-mono text-gray-400 mt-0.5">
              Official RSC-20 Inscription Companion Token on Robinhood Chain
            </p>
          </div>
        </div>



        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs mb-6">
          <div className="p-3.5 rounded-2xl bg-[#070B08] border border-[#00FF66]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Total Supply</span>
            <span className="text-sm font-extrabold text-white mt-1">
              {parseFloat(totalSupply).toLocaleString()} / 21M
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#070B08] border border-[#00FF66]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Mint Amount</span>
            <span className="text-sm font-extrabold text-[#00FF66] mt-1">
              100 ROBS / Mint
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-[#070B08] border border-[#00FF66]/20 flex flex-col justify-between">
            <span className="text-gray-400 text-[11px]">Your Mints Limit</span>
            <span className="text-sm font-extrabold text-amber-400 mt-1">
              {wallet.isConnected ? `${userMintsCount} / 10 Mints` : '0 / 10'}
            </span>
          </div>
        </div>

        {/* Mint Requirement Breakdown */}
        <div className="p-4 rounded-2xl bg-[#070B08] border border-[#00FF66]/30 font-mono text-xs space-y-2.5 mb-6">
          <div className="flex justify-between items-center text-gray-300">
            <span className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Burn Fee ($RSC):</span>
            </span>
            <span className="font-bold text-white">1,000 $RSC (Burned)</span>
          </div>

          <div className="flex justify-between items-center text-gray-300">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#00FF66]" />
              <span>Protocol ETH Fee:</span>
            </span>
            <span className="font-bold text-[#00FF66]">0.00005 ETH</span>
          </div>

          {wallet.isConnected && (
            <div className="pt-2 border-t border-[#00FF66]/15 flex justify-between text-[11px]">
              <span className="text-gray-400">Your $RSC Balance:</span>
              <span className={`font-bold ${parseFloat(userRscBalance) >= 1000 ? 'text-[#00FF66]' : 'text-red-400'}`}>
                {parseFloat(userRscBalance).toLocaleString()} $RSC
              </span>
            </div>
          )}
        </div>

        {/* Notifications / Error / Success Messages */}
        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-red-950/80 border border-red-500/50 text-red-200 font-mono text-xs flex items-start gap-2.5 mb-4">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="break-all">{errorMessage}</div>
          </div>
        )}

        {successMessage && (
          <div className="p-3.5 rounded-2xl bg-[#00FF66]/15 border border-[#00FF66]/50 text-[#00FF66] font-mono text-xs flex items-start gap-2.5 mb-4">
            <CheckCircle2 className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
            <div>
              <p>{successMessage}</p>
              {txHash && (
                <a
                  href={`${ROBINHOOD_CHAIN_EXPLORER}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-xs underline font-bold flex items-center gap-1 text-white hover:text-[#00FF66]"
                >
                  <span>View Transaction on Robinhood Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {!wallet.isConnected ? (
          <button
            onClick={onOpenWalletModal}
            className="w-full py-4 rounded-2xl bg-[#00FF66] hover:bg-[#00CC52] text-[#070B08] font-mono font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(0,255,102,0.4)] flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Connect EVM Wallet</span>
          </button>
        ) : isSoldOut ? (
          <button disabled className="w-full py-4 rounded-2xl bg-red-950/50 border border-red-500/50 text-red-500 font-mono font-bold text-sm cursor-not-allowed">
            SOLD OUT
          </button>
        ) : isMaxMintReached ? (
          <button disabled className="w-full py-4 rounded-2xl bg-[#0D140F] border border-[#00FF66]/20 text-[#00FF66]/50 font-mono font-bold text-sm cursor-not-allowed">
            Max Mints Reached (10/10)
          </button>
        ) : needsApproval ? (
          <button
            onClick={handleApproveRsc}
            disabled={isApproving || isMinting}
            className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isApproving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Flame className="w-5 h-5 fill-current" />}
            <span>Approve $RSC for Minting</span>
          </button>
        ) : (
          <button
            onClick={handleMintRobs}
            disabled={isMinting || isApproving}
            className="w-full py-4 rounded-2xl bg-[#00FF66] hover:bg-[#00CC52] text-[#070B08] font-mono font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(0,255,102,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isMinting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Flame className="w-5 h-5 fill-current" />}
            <span>Mint 100 $ROBS Now</span>
          </button>
        )}

        {/* Buy $RSC link if low balance */}
        <div className="mt-5 pt-4 border-t border-[#00FF66]/20 flex items-center justify-between font-mono text-xs text-gray-400">
          <span>Need more $RSC to mint?</span>
          <a
            href="https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00FF66] hover:underline font-bold flex items-center gap-1"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Buy $RSC on Sushi</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

      </div>
    </div>
  );
};
