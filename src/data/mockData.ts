import { GenesisTokenDetails, IndexerStats, InscriptionTx, FeedbackEntry, IndexerToken } from '../types';

export const INITIAL_INDEXER_TOKENS: IndexerToken[] = [
  {
    id: 'tok-milli',
    name: 'MILLI',
    ticker: 'MILLI',
    protocol: 'RSC-20',
    progressPercent: 0,
    mints6h: 0,
    holders: 0,
    transactions: 0,
    totalSupply: '500,000',
    mintedAmount: '0',
    limitPerMint: '1',
    contractAddress: '0x211f03ACa1F0D096D56ba277A4B13a95E177f1Bc',
    tradeUrl: '#',
    status: 'minting',
    launchTime: 'Live',
    description: 'Community token on Robinhood Chain with 500k supply.'
  },
  {
    id: 'tok-robs',
    name: 'ROBS',
    ticker: 'ROBS',
    protocol: 'RSC-20',
    progressPercent: 3.42,
    mints6h: 1840,
    holders: 482,
    transactions: 7182,
    totalSupply: '21,000,000',
    mintedAmount: '718,200',
    limitPerMint: '100',
    contractAddress: '0x984Bd36061776B3433501A3052cDff40E8b3d214',
    tradeUrl: 'https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0',
    status: 'minting',
    launchTime: 'Live',
    description: 'First official RSC-20 inscription token on Robinhood Chain. Requires RSC burn to mint.'
  },
  {
    id: 'tok-cats',
    name: 'CATS',
    ticker: 'CATS',
    protocol: 'RSC-20',
    progressPercent: 0,
    mints6h: 0,
    holders: 0,
    transactions: 0,
    totalSupply: '100,000,000',
    limitPerMint: '200',
    contractAddress: '0xCATS771928301a91e1140e909182312d44aa10c92',
    tradeUrl: 'https://www.sushi.com/robinhood/launchpad/token/0xE44946965bBc759399c42b5e5a8FbD24408B66B0',
    status: 'upcoming',
    launchTime: 'TBA',
    description: 'Community-driven feline inscription on Robinhood Chain RSC-20 protocol.'
  }
];

export const INITIAL_GENESIS_TOKEN: GenesisTokenDetails = {
  ticker: 'ROBINMAP',
  name: 'ROBINMAP Genesis NFT',
  status: 'Live',
  totalSupply: '10,000',
  limitPerMint: 'TBA',
  progressPercent: 0,
  mintPrice: '0 RSC (Free + Gas)',
  protocolFee: '0.0001 RSC',
  launchDate: 'Q3 2026 (Robinhood Chain Mainnet)',
  description: 'The first official inscription standard deployed on Robinhood Chain. Minting specifications and exact ticker name will be revealed exclusively on X (@robinhood_rsc20).'
};

export const INITIAL_INDEXER_STATS: IndexerStats = {
  blockHeight: 1482094,
  totalInscriptions: 1428930,
  tps: 842,
  gasPriceGwei: 0.002,
  activeMinters: 3412,
  indexerUptime: '99.99%'
};

export const MOCK_RECENT_TRANSACTIONS: InscriptionTx[] = [
  {
    id: 'tx-1',
    hash: '0xrh892f3a41bc901e739fa821104e768390ab182d334e819a1',
    blockNumber: 1482094,
    timestamp: 'Just now',
    from: '0x71C...8f2D',
    to: '0x000...0000',
    op: 'mint',
    ticker: 'RSC',
    amount: '1,000',
    gasFee: '0.00012 RSC',
    rawCalldata: '{"p":"rsc-20","op":"mint","tick":"rsc","amt":"1000"}',
    status: 'confirmed'
  },
  {
    id: 'tx-2',
    hash: '0xrh3301a9df28a7122b801a91e1140e909182312d44aa10c92',
    blockNumber: 1482093,
    timestamp: '4s ago',
    from: '0x3bA...22E1',
    to: '0x000...0000',
    op: 'mint',
    ticker: 'RSC',
    amount: '1,000',
    gasFee: '0.00011 RSC',
    rawCalldata: '{"p":"rsc-20","op":"mint","tick":"rsc","amt":"1000"}',
    status: 'confirmed'
  },
  {
    id: 'tx-3',
    hash: '0xrh90a18274f102bb3198001a182931089123019823108ab91',
    blockNumber: 1482092,
    timestamp: '9s ago',
    from: '0x89C...D012',
    to: '0x1A2...B3C4',
    op: 'transfer',
    ticker: 'ROBIN',
    amount: '50,000',
    gasFee: '0.00015 RSC',
    rawCalldata: '{"p":"rsc-20","op":"transfer","tick":"robin","amt":"50000"}',
    status: 'confirmed'
  },
  {
    id: 'tx-4',
    hash: '0xrh01298319a28e71823901a882d918230912301823ab192d1',
    blockNumber: 1482090,
    timestamp: '15s ago',
    from: '0x55E...990A',
    to: '0x000...0000',
    op: 'deploy',
    ticker: 'HOOD',
    amount: '100,000,000',
    gasFee: '0.00045 RSC',
    rawCalldata: '{"p":"rsc-20","op":"deploy","tick":"hood","max":"100000000","lim":"10000"}',
    status: 'confirmed'
  },
  {
    id: 'tx-5',
    hash: '0xrh71a0293810a9c812d71829d182390a1823102d18231c0a2',
    blockNumber: 1482088,
    timestamp: '22s ago',
    from: '0x221...440C',
    to: '0x000...0000',
    op: 'mint',
    ticker: 'RSC',
    amount: '1,000',
    gasFee: '0.00010 RSC',
    rawCalldata: '{"p":"rsc-20","op":"mint","tick":"rsc","amt":"1000"}',
    status: 'confirmed'
  },
  {
    id: 'tx-6',
    hash: '0xrh8812039120a1823901a823901a8239012a82d019283a091',
    blockNumber: 1482085,
    timestamp: '31s ago',
    from: '0x99B...3102',
    to: '0x000...0000',
    op: 'mint',
    ticker: 'HOOD',
    amount: '10,000',
    gasFee: '0.00011 RSC',
    rawCalldata: '{"p":"rsc-20","op":"mint","tick":"hood","amt":"10000"}',
    status: 'confirmed'
  }
];

export const INITIAL_FEEDBACK_ENTRIES: FeedbackEntry[] = [
  {
    id: 'fb-1',
    author: 'CryptoNode_X',
    role: 'Robinhood Chain Validator',
    category: 'Protocol Logic',
    message: 'The zero smart contract execution cost by inscribing JSON into calldata is extremely clever for Robinhood Chain low gas fees.',
    rating: 5,
    timestamp: '2 hours ago'
  },
  {
    id: 'fb-2',
    author: 'Web3_Designer',
    role: 'Community Reviewer',
    category: 'Website UI',
    message: 'The Robinhood electric green aesthetic and live telemetry dashboard look top-notch. Can’t wait for Genesis TBA reveal!',
    rating: 5,
    timestamp: '5 hours ago'
  },
  {
    id: 'fb-3',
    author: 'Dev_Alpha',
    role: 'Rust Developer',
    category: 'Indexer Performance',
    message: 'Will the open-source Rust indexer offer WebSocket stream subscriptions for dApp integrations? Testing simulator works great!',
    rating: 5,
    timestamp: '1 day ago'
  }
];

export const PROTOCOL_COMPARISON = [
  {
    feature: 'Primary Chain',
    rsc20: 'Robinhood Chain (RSC)',
    brc20: 'Bitcoin (BTC)',
    erc20: 'Ethereum (ETH)'
  },
  {
    feature: 'Data Storage Method',
    rsc20: 'Robinhood Calldata Inscriptions',
    brc20: 'Witness Taproot Inscriptions',
    erc20: 'EVM Storage Slots (State)'
  },
  {
    feature: 'Avg Transaction Fee',
    rsc20: '< $0.0001 USD (0.0001 RSC)',
    brc20: '$5.00 - $35.00+ USD',
    erc20: '$1.50 - $25.00+ USD'
  },
  {
    feature: 'Transaction Speed',
    rsc20: '< 1 Second Finality',
    brc20: '10 - 60 Minutes',
    erc20: '12 - 15 Seconds'
  },
  {
    feature: 'Smart Contract Gas Required',
    rsc20: 'Zero (Pure Calldata Encoding)',
    brc20: 'None (UTXO Witness)',
    erc20: 'High Execution Overhead'
  },
  {
    feature: 'Indexing Overhead',
    rsc20: 'Ultra-fast Light Indexer',
    brc20: 'Heavy Block Parsing',
    erc20: 'Native EVM State'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'What is RSC-20 Inscription Protocol?',
    answer: 'RSC-20 is a lightweight, high-performance inscription standard designed specifically for Robinhood Chain. It utilizes raw transaction calldata to encode token deployment, minting, and transfers directly onto the ledger with minimal gas fees and sub-second execution.'
  },
  {
    question: 'Why are token details marked as TBA?',
    answer: 'The RSC-20 Protocol is currently in its Community Review & Mainnet phase. To ensure absolute fairness and prevent front-running, the exact ticker name, genesis total supply, and mint limits of the first official token remain TBA until announced on our official X channel (@robinhood_rsc20).'
  },
  {
    question: 'How do I test minting on the RSC-20 Protocol?',
    answer: 'You can connect your Web3 Wallet (e.g. Robinhood Wallet, MetaMask, Rabby) to this website, switch to the Robinhood Chain Mainnet, claim test RSC tokens via our integrated faucet, and test the Mint Simulator directly!'
  },
  {
    question: 'How does the RSC-20 Indexer track balances?',
    answer: 'Since inscriptions are stored in pure EVM calldata, the open-source RSC-20 Rust Indexer parses blocks in real-time, validates mint operations against deployment parameters (max supply and per-mint limits), and updates wallet state deterministically.'
  },
  {
    question: 'Where can I find official announcements and join the community?',
    answer: 'All official updates, launch countdowns, and ticker reveals are published exclusively on our official Twitter/X account: https://x.com/robinhood_rsc20.'
  }
];
