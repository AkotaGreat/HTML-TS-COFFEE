import {
  createWalletClient,
  custom,
  createPublicClient,
  parseEther,
  formatEther,
  type WalletClient,
  type PublicClient,
  type Address,
  type Chain
} from 'viem'
import { contractAddress, abi } from './constants-js.js'

// Extend Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: any
  }
}

const ConnectButton = document.getElementById('ConnectButton') as HTMLButtonElement
const buyCoffee = document.getElementById('buyCoffee') as HTMLButtonElement
const getBalanceButton = document.getElementById('getBalance') as HTMLButtonElement
const withdrawButton = document.getElementById('withdrawButton') as HTMLButtonElement
const checkAmountButton = document.getElementById('checkAmountButton') as HTMLButtonElement

let walletClient: WalletClient
let publicClient: PublicClient | undefined

async function connect(): Promise<void> {
  if (typeof window.ethereum !== 'undefined') {
    walletClient = createWalletClient({
      transport: custom(window.ethereum)
    })
    await walletClient.requestAddresses()
    ConnectButton.innerHTML = 'Connected'
  } else {
    console.log('Please download wallet')
  }
}

async function fund(): Promise<void> {
  const ethAmountInput = document.getElementById('ethAmount') as HTMLInputElement
  const ethAmount = ethAmountInput.value
  console.log(`Funding with ${ethAmount}`)

  if (typeof window.ethereum !== 'undefined') {
    walletClient = createWalletClient({
      transport: custom(window.ethereum)
    })

    const [connectedWallet] = await walletClient.requestAddresses()
    const currentChain = await getCurrentChain(walletClient)

    const tempPublicClient = createPublicClient({
      transport: custom(window.ethereum)
    })

    const { request } = await tempPublicClient.simulateContract({
      address: contractAddress as Address,
      abi: abi,
      functionName: 'fund',
      account: connectedWallet,
      chain: currentChain,
      value: parseEther(ethAmount)
    })

    const hash = await walletClient.writeContract(request)
    console.log(`${hash}`)
  } else {
    console.log('Please download wallet')
  }
}

async function getCurrentChain(client: WalletClient): Promise<Chain> {
  const chainId = await client.getChainId()

  if (chainId === 31337) {
    return {
      id: 31337,
      name: 'anvil',
      nativeCurrency: {
        name: 'Ethereum',
        symbol: 'ETH',
        decimals: 18
      },
      rpcUrls: {
        default: {
          http: ['http://127.0.0.1:8545']
        }
      }
    } as Chain
  } else {
    throw new Error(`Unsupported chain: ${chainId}`)
  }
}

async function getBalance(): Promise<void> {
  if (typeof window.ethereum !== 'undefined') {
    const tempPublicClient = createPublicClient({
      transport: custom(window.ethereum)
    })
    
    const balance = await tempPublicClient.getBalance({
      address: contractAddress as Address
    })
    console.log(formatEther(balance))
  }
}

async function checkFundedAmount(): Promise<void> {
  console.log('Checking funded amount...')

  if (typeof window.ethereum !== 'undefined') {
    const addressInput = document.getElementById('wallet-Address') as HTMLInputElement
    const address = addressInput.value

    if (!address || address.trim() === '') {
      console.log('Enter a valid address')
      return
    }

    const tempPublicClient = createPublicClient({
      transport: custom(window.ethereum)
    })

    const fundedAmount = await tempPublicClient.readContract({
      address: contractAddress as Address,
      abi: abi,
      functionName: 'getAddressToAmountFunded',
      args: [address as Address]
    })

    console.log(`Address: ${address}`)
    console.log(`FundedAmount: ${fundedAmount}`)
  } else {
    console.log('Please download wallet')
  }
}

async function withdraw(): Promise<void> {
  console.log('Withdrawing funds...')

  if (typeof window.ethereum !== 'undefined') {
    walletClient = createWalletClient({
      transport: custom(window.ethereum)
    })

    const [connectedWallet] = await walletClient.requestAddresses()
    const currentChain = await getCurrentChain(walletClient)

    const tempPublicClient = createPublicClient({
      transport: custom(window.ethereum)
    })

    try {
      const { request } = await tempPublicClient.simulateContract({
        address: contractAddress as Address,
        abi: abi,
        functionName: 'withdraw',
        account: connectedWallet,
        chain: currentChain
      })

      const hash = await walletClient.writeContract({ ...request, gas: BigInt(300000) })
      console.log(`Withdraw transaction hash: ${hash}`)
    } catch (error: any) {
      console.error('Withdraw failed:', error.shortMessage || error)
    }
  } else {
    console.log('Please install MetaMask')
  }
}

ConnectButton.onclick = connect
buyCoffee.onclick = fund
getBalanceButton.onclick = getBalance
withdrawButton.onclick = withdraw
checkAmountButton.onclick = checkFundedAmount