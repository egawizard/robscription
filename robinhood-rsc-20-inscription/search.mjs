const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function run() {
    // Try to get a recent block and look for txs to the router
    // Or just search the router contract's transactions via an explorer API if one exists.
    console.log("We need the exact encoding for uniswapV3SwapTo.");
}
run();
