const { ethers } = require('ethers')
const path = require('path')

const abi = require(path.join(__dirname, '..', 'artifacts', 'contracts', 'DappVotes.sol', 'DappVotes.json')).abi
const address = require(path.join(__dirname, '..', 'artifacts', 'contractAddress.json')).address
const rpcUrl = process.env.NEXT_APP_RPC_URL || 'http://127.0.0.1:8545'

async function main() {
  console.log('RPC URL:', rpcUrl)
  console.log('Contract address:', address)
  const provider = new ethers.providers.JsonRpcProvider(rpcUrl)
  const contract = new ethers.Contract(address, abi, provider)
  try {
    const polls = await contract.getPolls()
    console.log('getPolls() returned:', JSON.stringify(polls, null, 2))
  } catch (err) {
    console.error('Error calling getPolls():')
    console.error(err)
  }
}

main()
