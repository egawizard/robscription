export type NetworkType = 'mainnet' | 'testnet';

export type WalletType = 'robinhood' | 'metamask' | 'okx' | 'rabby' | 'coin98';

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  walletName: string | null;
  balanceRSC: number;
  network: NetworkType;
}

export interface InscriptionPayload {
  p: 'rsc-20';
  op: 'deploy' | 'mint' | 'transfer';
  tick: string;
  max?: string;
  lim?: string;
  amt?: string;
  to?: string;
}

export interface InscriptionTx {
  id: string;
  hash: string;
  blockNumber: number;
  timestamp: string;
  from: string;
  to: string;
  op: 'mint' | 'deploy' | 'transfer';
  ticker: string;
  amount: string;
  gasFee: string;
  rawCalldata: string;
  status: 'confirmed' | 'indexing' | 'failed';
}

export interface IndexerStats {
  blockHeight: number;
  totalInscriptions: number;
  tps: number;
  gasPriceGwei: number;
  activeMinters: number;
  indexerUptime: string;
}

export interface IndexerToken {
  id: string;
  name: string;
  ticker: string;
  protocol: string;
  logoUrl?: string;
  progressPercent: number;
  mints6h: number;
  holders: number;
  transactions: number;
  totalSupply: string;
  mintedAmount?: string;
  limitPerMint: string;
  contractAddress?: string;
  tradeUrl: string;
  status: 'upcoming' | 'minting' | 'completed';
  launchTime?: string;
  description?: string;
}

export interface GenesisTokenDetails {
  ticker: string;
  name: string;
  status: 'TBA' | 'Live' | 'Ended';
  totalSupply: string;
  limitPerMint: string;
  progressPercent: number;
  mintPrice: string;
  protocolFee: string;
  launchDate: string;
  description: string;
}

export interface FeedbackEntry {
  id: string;
  author: string;
  role: string;
  category: 'Protocol Logic' | 'Website UI' | 'Indexer Performance' | 'Feature Request';
  message: string;
  rating: number;
  timestamp: string;
}

export interface WhitelistPass {
  passId: string;
  xHandle: string;
  walletAddress: string;
  tier: 'Genesis Pioneer' | 'VIP Supporter' | 'Community Validator';
  mintRights: string;
  createdAt: string;
}
