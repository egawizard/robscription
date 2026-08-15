const { ethers } = require('ethers');

async function check() {
  const provider = new ethers.JsonRpcProvider('https://rpc.robinhoodchain.com'); // wait, I don't know the RPC. I'll just use the one they are connected to in window.ethereum.
  console.log("done");
}
check();
