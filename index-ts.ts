// Import from viem
import {
  createWalletClient,
  createPublicClient,
  custom,
  parseEther,
  formatEther,
  type Chain,
  type Address,
} from "viem";


import { contractAddress, abi } from "./constants-js.js";

// 🔹 Declare MetaMask injection
declare global {
  interface Window {
    ethereum?: any;
  }
}

// 🔹 Get DOM elements with proper typing
const ConnectButton = document.getElementById("ConnectButton") as HTMLButtonElement;
const buyCoffee = document.getElementById("buyCoffee") as HTMLButtonElement;
const getBalanceButton = document.getElementById("getBalance") as HTMLButtonElement;
const withdrawButton = document.getElementById("withdrawButton") as HTMLButtonElement;

console.log('HI')

let walletClient: any;
let publicClient: any;

async function connect() {
  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      transport: custom(window.ethereum),
    });

    await walletClient.requestAddresses();
    ConnectButton.innerHTML = "Connected";
  } else {
    console.log("Please download wallet");
  }
}

async function fund() {
  const ethAmount = (document.getElementById("ethAmount") as HTMLInputElement).value;
  console.log(`Funding with ${ethAmount}`);

  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      transport: custom(window.ethereum),
    });

    const [connectedWallet]: [Address] = await walletClient.requestAddresses();
    const currentChain = await getCurrentChain(walletClient);

    publicClient = createPublicClient({
      transport: custom(window.ethereum),
    });

    const { request } = await publicClient.simulateContract({
      address: contractAddress as Address,
      abi,
      functionName: "fund",
      account: connectedWallet,
      chain: currentChain,
      value: parseEther(ethAmount),
    });

    const hash = await walletClient.writeContract(request);
    console.log(`${hash}`);
  } else {
    console.log("Please download wallet");
  }
}

async function getCurrentChain(client: any): Promise<Chain> {
  const chainId = await client.getChainId();

  if (chainId === 31337) {
    return {
      id: 31337,
      name: "anvil",
      nativeCurrency: {
        name: "Ethereum",
        symbol: "ETH",
        decimals: 18,
      },
      rpcUrls: {
        default: {
          http: ["http://127.0.0.1:8545"],
        },
      },
    };
  } else {
    throw new Error(`Unsupported chain: ${chainId}`);
  }
}

async function getBalance() {
  if (typeof window.ethereum !== "undefined") {
    publicClient = createPublicClient({
      transport: custom(window.ethereum),
    });

    const balance = await publicClient.getBalance({
      address: contractAddress as Address,
    });
    console.log(formatEther(balance));
  }
}

async function withdraw() {
  console.log("Withdrawing funds...");

  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      transport: custom(window.ethereum),
    });

    const [connectedWallet]: [Address] = await walletClient.requestAddresses();
    const currentChain = await getCurrentChain(walletClient);

    publicClient = createPublicClient({
      transport: custom(window.ethereum),
    });

    try {
      const { request } = await publicClient.simulateContract({
        address: contractAddress as Address,
        abi,
        functionName: "withdraw",
        account: connectedWallet,
        chain: currentChain,
      });

      const hash = await walletClient.writeContract(request);
      console.log(`Withdraw transaction hash: ${hash}`);
    } catch (error: any) {
      console.error("Withdraw failed:", error.shortMessage || error);
    }
  } else {
    console.log("Please install MetaMask");
  }
}

// 🔹 Attach button event handlers
ConnectButton.onclick = connect;
buyCoffee.onclick = fund;
getBalanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
