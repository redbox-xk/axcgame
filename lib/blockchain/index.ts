// AUREXIA BLOCKCHAIN - Core Layer
// Complete blockchain implementation for AXC token and game mechanics

import crypto from 'crypto'

export interface Block {
  index: number
  timestamp: number
  transactions: Transaction[]
  previousHash: string
  hash: string
  nonce: number
  miner: string
}

export interface Transaction {
  id: string
  from: string
  to: string
  amount: number
  type: 'transfer' | 'mint' | 'burn' | 'stake' | 'reward' | 'battle-reward'
  timestamp: number
  signature?: string
  data?: Record<string, any>
}

export interface Wallet {
  address: string
  publicKey: string
  privateKey: string
  balance: number
  stakedBalance: number
  nonce: number
}

export class AurexiaBlockchain {
  private chain: Block[] = []
  private mempool: Transaction[] = []
  private wallets: Map<string, Wallet> = new Map()
  private difficulty = 4
  private miningReward = 10
  private readonly maxBlockSize = 100

  constructor() {
    this.createGenesisBlock()
  }

  private createGenesisBlock(): void {
    const genesisBlock: Block = {
      index: 0,
      timestamp: Date.now(),
      transactions: [],
      previousHash: '0',
      hash: '',
      nonce: 0,
      miner: 'genesis',
    }
    genesisBlock.hash = this.calculateHash(genesisBlock)
    this.chain.push(genesisBlock)
  }

  private calculateHash(block: Block): string {
    const blockString = JSON.stringify({
      index: block.index,
      timestamp: block.timestamp,
      transactions: block.transactions,
      previousHash: block.previousHash,
      nonce: block.nonce,
    })
    return crypto.createHash('sha256').update(blockString).digest('hex')
  }

  public generateWallet(): Wallet {
    const keyPair = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
    })
    const address = crypto
      .createHash('sha256')
      .update(keyPair.publicKey.export({ type: 'spki', format: 'pem' }))
      .digest('hex')
      .substring(0, 40)

    const wallet: Wallet = {
      address,
      publicKey: keyPair.publicKey.export({ type: 'spki', format: 'pem' }) as string,
      privateKey: keyPair.privateKey.export({ type: 'pkcs8', format: 'pem' }) as string,
      balance: 1000,
      stakedBalance: 0,
      nonce: 0,
    }

    this.wallets.set(address, wallet)
    return wallet
  }

  public addTransaction(transaction: Transaction): boolean {
    if (!this.validateTransaction(transaction)) {
      return false
    }
    this.mempool.push(transaction)
    return true
  }

  private validateTransaction(tx: Transaction): boolean {
    const sender = this.wallets.get(tx.from)
    if (!sender) return false
    if (sender.balance < tx.amount) return false
    if (tx.from === tx.to) return false
    return true
  }

  public mineBlock(minerAddress: string): boolean {
    const transactions = this.mempool.slice(0, this.maxBlockSize)
    const newBlock: Block = {
      index: this.chain.length,
      timestamp: Date.now(),
      transactions,
      previousHash: this.chain[this.chain.length - 1].hash,
      hash: '',
      nonce: 0,
      miner: minerAddress,
    }

    let hash = this.calculateHash(newBlock)
    while (!hash.startsWith('0'.repeat(this.difficulty))) {
      newBlock.nonce++
      hash = this.calculateHash(newBlock)
    }

    newBlock.hash = hash

    // Process transactions
    for (const tx of transactions) {
      const sender = this.wallets.get(tx.from)
      const receiver = this.wallets.get(tx.to)

      if (sender && receiver) {
        sender.balance -= tx.amount
        receiver.balance += tx.amount
        sender.nonce++
      }
    }

    // Mining reward
    const miner = this.wallets.get(minerAddress)
    if (miner) {
      miner.balance += this.miningReward
    }

    this.chain.push(newBlock)
    this.mempool = this.mempool.slice(this.maxBlockSize)

    return true
  }

  public getBalance(address: string): number {
    return this.wallets.get(address)?.balance ?? 0
  }

  public getChain(): Block[] {
    return this.chain
  }

  public isChainValid(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const block = this.chain[i]
      if (block.hash !== this.calculateHash(block)) {
        return false
      }
      if (block.previousHash !== this.chain[i - 1].hash) {
        return false
      }
    }
    return true
  }

  public getWallet(address: string): Wallet | undefined {
    return this.wallets.get(address)
  }
}

// Singleton instance
export const blockchain = new AurexiaBlockchain()
