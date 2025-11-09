import {createWalletClient, custom, createPublicClient, parseEther, defineChain, formatEther} from 'https://esm.sh/viem'
import {contractAddress, abi} from './constants-js.js'

const ConnectButton = document.getElementById('ConnectButton')
const buyCoffee = document.getElementById('buyCoffee')
const getBalanceButton = document.getElementById('getBalance')
const withdrawButton = document.getElementById('withdrawButton')
const checkAmountButton = document.getElementById('checkAmountButton')



let walletClient
let publicClient

async function connect(){
    if (typeof window.ethereum !== 'undefined') {
        walletClient = createWalletClient({
            transport: custom(window.ethereum)
        })
        await walletClient.requestAddresses()
        ConnectButton.innerHTML = 'Connected'
    }
    else {
        console.log('Please download wallet')
    }
}
async function fund(){
    const ethAmount = document.getElementById('ethAmount').value
    console.log(`Funding with ${ethAmount} `)

    if (typeof window.ethereum !== 'undefined') {
        walletClient = createWalletClient({
            transport: custom(window.ethereum)
        })
        
        const [connectedWallet] = await walletClient.requestAddresses()
        const currentChain = await getCurrentChain(walletClient)

        publicClient = createPublicClient({
            transport: custom(window.ethereum)
        })
        const {request} = await publicClient.simulateContract({
            address: contractAddress,
            abi: abi,
            functionName: 'fund',
            account: connectedWallet,
            chain: currentChain,
            value: parseEther(ethAmount)
        })
        const hash = await walletClient.writeContract(request)
        console.log(`${hash}`)
    }
    else {
        console.log('Please download wallet')
    }
}
async function getCurrentChain(client) {
    const chainId = await client.getChainId()
  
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
    }
    } else {
        throw new Error(`Unsupported chain: ${chainId}`)
    }
}
async function getBalance(){
    if (typeof window.ethereum !== 'undefined') {
        publicClient = createPublicClient({
            transport: custom(window.ethereum)
        })
        const balance = await publicClient.getBalance({
            address: contractAddress
        })
        console.log(formatEther(balance))
    }
}
async function checkFundedAmount(){
    console.log("Checking funded amount...")

    if (typeof window.ethereum !== 'undefined') {
        const address = document.getElementById('wallet-Address').value

        if (!address || address.trim() === ''){
            console.log('Enter a valid address')
            return
        }

        publicClient = createPublicClient({
            transport: custom(window.ethereum)
        })
        const fundedAmount = await publicClient.readContract({
            address: contractAddress,
            abi: abi,
            functionName: 'getAddressToAmountFunded',
            args: [address]
        })
        console.log(`Address: ${address}`)
        console.log(`FundedAmount: ${fundedAmount}`)
    }
    else {
        console.log('Please download wallet')
    }
}
async function withdraw() {
  console.log("Withdrawing funds...")

  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      transport: custom(window.ethereum),
    })

    const [connectedWallet] = await walletClient.requestAddresses()
    const currentChain = await getCurrentChain(walletClient)

    publicClient = createPublicClient({
      transport: custom(window.ethereum),
    })

    try {
      const { request } = await publicClient.simulateContract({
        address: contractAddress,
        abi: abi,
        functionName: "withdraw",
        account: connectedWallet,
        chain: currentChain,
      })

      const hash = await walletClient.writeContract({ ...request, gas : 300000n})
      console.log(`Withdraw transaction hash: ${hash}`)
    } catch (error) {
      console.error("Withdraw failed:", error.shortMessage || error)
    }
  } else {
    console.log("Please install MetaMask")
  }
}


ConnectButton.onclick = connect
buyCoffee.onclick = fund
getBalanceButton.onclick = getBalance
withdrawButton.onclick = withdraw
checkAmountButton.onclick = checkFundedAmount