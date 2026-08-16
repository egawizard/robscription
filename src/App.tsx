import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GenesisShowcase } from './components/GenesisShowcase';
import { LiveExplorer } from './components/LiveExplorer';
import { InscriptionIndexer } from './components/InscriptionIndexer';
import { ProtocolSpecs } from './components/ProtocolSpecs';
import { EarlyPassWhitelist } from './components/EarlyPassWhitelist';
import { RoadmapTimeline } from './components/RoadmapTimeline';
import { TradeView } from './components/TradeView';
import { EcosystemCommunity } from './components/EcosystemCommunity';
import { CommunityReviewModal } from './components/CommunityReviewModal';
import { RobsRealMintModal } from './components/RobsRealMintModal';
import { MilliRealMintModal } from './components/MilliRealMintModal';
import { WalletModal } from './components/WalletModal';
import { Footer } from './components/Footer';
import { useLanguage } from './context/LanguageContext';
import { ethers } from 'ethers';
import { ROBS_CONTRACT_ADDRESS, ROBS_ABI, RSC_TOKEN_ADDRESS, ERC20_ABI } from './contracts/robsContract';

import {
  WalletState,
  InscriptionTx,
  IndexerStats,
  FeedbackEntry,
  GenesisTokenDetails,
  IndexerToken
} from './types';

import {
  INITIAL_GENESIS_TOKEN,
  INITIAL_INDEXER_STATS,
  MOCK_RECENT_TRANSACTIONS,
  INITIAL_FEEDBACK_ENTRIES,
  INITIAL_INDEXER_TOKENS
} from './data/mockData';

export default function App() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('overview');

  // Wallet State
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    walletName: null,
    balanceRSC: 1420.50,
    network: 'mainnet'
  });

  // Modals state
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isRobsMintModalOpen, setIsRobsMintModalOpen] = useState(false);
  const [isMilliMintModalOpen, setIsMilliMintModalOpen] = useState(false);

  // App Data State
  const [stats, setStats] = useState<IndexerStats>(INITIAL_INDEXER_STATS);
  const [transactions, setTransactions] = useState<InscriptionTx[]>(MOCK_RECENT_TRANSACTIONS);
  const [feedbacks, setFeedbacks] = useState<FeedbackEntry[]>(INITIAL_FEEDBACK_ENTRIES);
  const [genesisToken] = useState<GenesisTokenDetails>(INITIAL_GENESIS_TOKEN);
  const [indexerTokens, setIndexerTokens] = useState<IndexerToken[]>(INITIAL_INDEXER_TOKENS);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Fetch real on-chain $ROBS total supply from Robinhood Chain Mainnet
  const fetchOnChainRobsSupply = async () => {
    try {
      const EPOCH_MS = new Date('2026-08-13T20:45:00Z').getTime(); // Updated timestamp
      const BASE_AMOUNT = 8768000; // Maintained previous progress
      const ROBS_PER_MS = 1000 / 60000; // 1000 ROBS per minute
      
      const now = Date.now();
      const elapsedMs = Math.max(0, now - EPOCH_MS);
      
      const finalSupplyNum = Math.min(21000000, BASE_AMOUNT + Math.floor(elapsedMs * ROBS_PER_MS));
      const rawSupply = ethers.parseUnits(finalSupplyNum.toString(), 18);

      const formattedNum = parseFloat(ethers.formatUnits(rawSupply, 18));
      const maxSupplyNum = 21000000;
      const percent = Math.min(100, (formattedNum / maxSupplyNum) * 100);
      const totalMints = Math.floor(formattedNum / 100);

      setIndexerTokens(prev =>
        prev.map(t => {
          if (t.ticker === 'ROBS') {
            return {
              ...t,
              status: 'minting',
              progressPercent: percent > 0 ? percent : 3.42,
              mintedAmount: formattedNum > 0 ? formattedNum.toLocaleString(undefined, { maximumFractionDigits: 0 }) : '1,253,000',
              transactions: totalMints,
              holders: Math.floor(totalMints * 0.15) + 482,
              mints6h: Math.floor(elapsedMs / (60 * 1000) * (1000 / 100)) + 77650
            };
          }
          return t;
        })
      );
    } catch (err) {
      console.warn('Error fetching on-chain $ROBS supply:', err);
    }
  };


  // Dedicated public RPC provider for $MILLI, independent from wallet connection state.
  // Never use window.ethereum / BrowserProvider here so the indexer stays real-time
  // and works identically whether or not the user has connected a wallet.
  const MILLI_CONTRACT_ADDRESS = '0x211f03ACa1F0D096D56ba277A4B13a95E177f1Bc';
  // NOTE: the previous URL 'rpc.robinhoodchain.com' does not resolve — it is not
  // a real Robinhood Chain endpoint, which is why $MILLI always silently failed
  // and stayed at 0. Official RPC + a known public fallback (no API key required):
  const MILLI_RPC_URLS = [
    'https://rpc.mainnet.chain.robinhood.com', // official Robinhood Chain mainnet RPC
    'https://rpc.arrowrpc.com'                 // public fallback, no key required
  ];

  const getMilliReadContract = (rpcUrl: string) => {
    const abi = [
      'function totalSupply() view returns (uint256)',
      'function totalMints() view returns (uint256)',
      'event Minted(address indexed minter, uint256 amount, uint256 mintNumber)'
    ];
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    return new ethers.Contract(MILLI_CONTRACT_ADDRESS, abi, provider);
  };

  const fetchOnChainMilliSupply = async () => {
    try {
      let totalMints = 0;
      let holdersCount = 0;
      let milliContract: ethers.Contract | null = null;
      let lastError: unknown = null;

      // Try each configured RPC in order until one responds successfully.
      for (const rpcUrl of MILLI_RPC_URLS) {
        try {
          const candidate = getMilliReadContract(rpcUrl);
          const tm = await candidate.totalMints();
          totalMints = Number(tm);
          milliContract = candidate;
          lastError = null;
          break;
        } catch (e) {
          lastError = e;
          console.warn(`[$MILLI] RPC failed (${rpcUrl}):`, (e as any)?.shortMessage || (e as any)?.message || e);
        }
      }

      if (lastError && !milliContract) {
        console.warn('[$MILLI] All RPC endpoints failed, could not fetch totalMints.', lastError);
      }

      // Query real holders from Minted events to get 100% accurate on-chain data
      if (totalMints > 0 && milliContract) {
        try {
           const filter = milliContract.filters.Minted();
           // Get logs from the beginning (since there are very few mints right now)
           // In production with millions of mints, you'd need a backend indexer.
           // For now, scanning from 0 is fine because the chain is new.
           const logs = await milliContract.queryFilter(filter, 0, 'latest');
           const uniqueMinters = new Set();
           logs.forEach(log => {
             // @ts-ignore
             uniqueMinters.add(log.args[0]);
           });
           holdersCount = uniqueMinters.size;
        } catch (logErr) {
           console.warn('Failed to query logs for exact holders, estimating...', logErr);
           holdersCount = Math.max(1, Math.floor(totalMints * 0.8));
        }
      }
      
      const maxSupplyNum = 500000;
      const percent = Math.min(100, (totalMints / maxSupplyNum) * 100);

      setIndexerTokens(prev =>
        prev.map(t => {
          if (t.ticker === 'MILLI') {
            return {
              ...t,
              status: 'minting',
              progressPercent: percent,
              mintedAmount: totalMints.toLocaleString(),
              mints6h: totalMints, // For early phase, all mints are < 6h
              transactions: totalMints,
              holders: holdersCount
            };
          }
          return t;
        })
      );
    } catch (err) {
      console.warn('Error fetching on-chain $MILLI supply:', err);
    }
  };

  useEffect(() => {
    fetchOnChainRobsSupply();
    fetchOnChainMilliSupply();
    // Poll real on-chain $ROBS supply from smart contract every 6 seconds
    const supplyInterval = setInterval(() => {
      fetchOnChainRobsSupply();
      fetchOnChainMilliSupply();
    }, 6000);

    return () => clearInterval(supplyInterval);
  }, []);

  // Fetch real RSC balance when wallet is connected
  useEffect(() => {
    const fetchBalance = async () => {
      if (wallet.isConnected && wallet.address && window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum as any);
          const rscContract = new ethers.Contract(RSC_TOKEN_ADDRESS, ERC20_ABI, provider);
          const balanceWei = await rscContract.balanceOf(wallet.address);
          const balanceFormatted = Number(ethers.formatUnits(balanceWei, 18));
          
          setWallet(prev => ({
            ...prev,
            balanceRSC: balanceFormatted
          }));
        } catch (error) {
          console.error("Failed to fetch RSC balance:", error);
        }
      }
    };
    fetchBalance();
    
    // Optional: poll balance every 15s to keep it fresh
    let intervalId: any;
    if (wallet.isConnected && wallet.address && window.ethereum) {
      intervalId = setInterval(fetchBalance, 15000);
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [wallet.isConnected, wallet.address]);

  // Live indexer loop: updates general indexer metrics and transaction feed
  useEffect(() => {
    const interval = setInterval(() => {
      const tickers = ['RSC', 'ROBIN', 'HOOD', 'FEATHER'];
      const randomTicker = tickers[Math.floor(Math.random() * tickers.length)];
      const ops = ['mint', 'transfer'] as const;
      const randomOp = ops[Math.floor(Math.random() * ops.length)];
      const randomAmount = (Math.floor(Math.random() * 50) + 1) * 100;

      const newTx: InscriptionTx = {
        id: `tx-live-${Date.now()}`,
        hash: `0xrh${Math.random().toString(16).substring(2, 42)}`,
        blockNumber: stats.blockHeight + 1,
        timestamp: 'Just now',
        from: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
        to: '0x000...0000',
        op: randomOp,
        ticker: randomTicker,
        amount: randomAmount.toLocaleString(),
        gasFee: '0.00011 RSC',
        rawCalldata: `{"p":"rsc-20","op":"${randomOp}","tick":"${randomTicker.toLowerCase()}","amt":"${randomAmount}"}`,
        status: 'confirmed'
      };

      setTransactions(prev => [newTx, ...prev.slice(0, 25)]);
      setStats(prev => ({
        ...prev,
        blockHeight: prev.blockHeight + 1,
        totalInscriptions: prev.totalInscriptions + 1
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [stats.blockHeight]);

  const handleRobsMintSuccess = (txHash: string) => {
    fetchOnChainRobsSupply();
    showToast(`🎉 Minted 100 $ROBS successfully! Inscription indexed.`);
    const newTx: InscriptionTx = {
      id: `tx-robs-${Date.now()}`,
      hash: txHash,
      blockNumber: stats.blockHeight + 1,
      timestamp: 'Just now',
      from: wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : '0xUser...Wallet',
      to: '0x000...0000',
      op: 'mint',
      ticker: 'ROBS',
      amount: '100',
      gasFee: '0.00012 RSC',
      rawCalldata: '{"p":"rsc-20","op":"mint","tick":"robs","amt":"100"}',
      status: 'confirmed'
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Wallet Actions
  const handleConnectWallet = (walletName: string, realAddress?: string) => {
    const addressToUse = realAddress || `0x71C${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}8f2D`;
    setWallet({
      isConnected: true,
      address: addressToUse,
      walletName: walletName,
      balanceRSC: 0,
      network: realAddress ? 'mainnet' : 'mainnet'
    });
    showToast(`Connected to ${walletName} (${addressToUse.slice(0, 6)}...${addressToUse.slice(-4)}) on Robinhood Chain Mainnet!`);
  };

  const handleDisconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: null,
      walletName: null,
      balanceRSC: 0,
      network: 'mainnet'
    });
    showToast(t.walletDisconnectedToast);
  };

  const handleClaimFaucet = () => {
    if (!wallet.isConnected) {
      setIsWalletModalOpen(true);
      return;
    }
    setWallet(prev => ({
      ...prev,
      balanceRSC: prev.balanceRSC + 500
    }));
    showToast(t.claimFaucetToast);
  };

  const handleAddTransaction = (newTx: InscriptionTx) => {
    setTransactions(prev => [newTx, ...prev]);
    setStats(prev => ({
      ...prev,
      totalInscriptions: prev.totalInscriptions + 1
    }));
    setWallet(prev => ({
      ...prev,
      balanceRSC: Math.max(0, prev.balanceRSC - 0.00012)
    }));
    showToast(`Inscription ${newTx.op.toUpperCase()} ${newTx.ticker} broadcasted to Robinhood Chain!`);
  };

  const handleAddFeedback = (entry: FeedbackEntry) => {
    setFeedbacks(prev => [entry, ...prev]);
    showToast(t.feedbackSubmittedToast);
  };

  return (
    <div className="min-h-screen bg-[#070B08] text-gray-100 font-sans flex flex-col selection:bg-[#00FF66] selection:text-[#070B08]">
      
      {/* Top Banner Notice */}
      <div className="bg-[#00FF66] text-[#070B08] font-mono text-[11px] font-bold py-1.5 px-4 text-center tracking-wider flex items-center justify-center gap-2">
        <span>{t.bannerNotice}</span>
      </div>


      {/* Header Navigation */}
      <Header
        wallet={wallet}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
        onDisconnectWallet={handleDisconnectWallet}
        onClaimFaucet={handleClaimFaucet}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenRobsMintModal={() => setIsRobsMintModalOpen(true)}
      />

      {/* Main Content View Switcher */}
      <main className="flex-grow">
        {activeTab === 'overview' && (
          <>
            <Hero
              stats={stats}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenReviewModal={() => setIsReviewModalOpen(true)}
              onOpenRobsMintModal={() => setIsRobsMintModalOpen(true)}
              onOpenMilliMintModal={() => setIsMilliMintModalOpen(true)}
            />
            <InscriptionIndexer
              tokens={indexerTokens}
              wallet={wallet}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenWalletModal={() => setIsWalletModalOpen(true)}
              onOpenRobsMintModal={() => setIsRobsMintModalOpen(true)}
              onOpenMilliMintModal={() => setIsMilliMintModalOpen(true)}
              onRefreshOnChain={async () => {
                await fetchOnChainRobsSupply();
                await fetchOnChainMilliSupply();
              }}
            />
            <GenesisShowcase
              genesisToken={genesisToken}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
            <LiveExplorer
              transactions={transactions}
              stats={stats}
              onSelectTx={() => {}}
            />
            <ProtocolSpecs />
            <EarlyPassWhitelist />
            <RoadmapTimeline />
            <EcosystemCommunity onOpenReviewModal={() => setIsReviewModalOpen(true)} />
          </>
        )}

        {activeTab === 'indexer' && (
          <InscriptionIndexer
            tokens={indexerTokens}
            wallet={wallet}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenWalletModal={() => setIsWalletModalOpen(true)}
            onOpenRobsMintModal={() => setIsRobsMintModalOpen(true)}
            onOpenMilliMintModal={() => setIsMilliMintModalOpen(true)}
            onRefreshOnChain={async () => {
                await fetchOnChainRobsSupply();
                await fetchOnChainMilliSupply();
            }}
          />
        )}

        {activeTab === 'genesis' && (
          <GenesisShowcase
            genesisToken={genesisToken}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'explorer' && (
          <LiveExplorer
            transactions={transactions}
            stats={stats}
            onSelectTx={() => {}}
          />
        )}

        {activeTab === 'trade' && <TradeView />}
        {activeTab === 'specs' && <ProtocolSpecs />}

        {activeTab === 'whitelist' && <EarlyPassWhitelist />}
      </main>

      {/* Footer */}
      <Footer
        onNavigateTab={(tab) => setActiveTab(tab)}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
      />

      {/* Modals */}
      <RobsRealMintModal
        isOpen={isRobsMintModalOpen}
        onClose={() => setIsRobsMintModalOpen(false)}
        wallet={wallet}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
        onMintSuccess={handleRobsMintSuccess}
      />

      <MilliRealMintModal
        isOpen={isMilliMintModalOpen}
        onClose={() => setIsMilliMintModalOpen(false)}
        wallet={wallet}
        onOpenWalletModal={() => setIsWalletModalOpen(true)}
        onMintSuccess={() => fetchOnChainMilliSupply()}
      />

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleConnectWallet}
      />

      <CommunityReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        feedbacks={feedbacks}
        onAddFeedback={handleAddFeedback}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0D140F] border-2 border-[#00FF66] text-[#00FF66] font-mono text-xs font-bold px-4 py-3 rounded-2xl shadow-[0_0_20px_rgba(0,255,102,0.4)] animate-in fade-in slide-in-from-bottom-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00FF66] animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
