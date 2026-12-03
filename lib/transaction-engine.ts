// Live Transaction Engine - Real AXC Transfers

export interface Transaction {
  id: string
  from: string
  to: string
  amount: number
  token: string
  type: 'transfer' | 'stake' | 'unstake' | 'reward' | 'burn'
  status: 'pending' | 'confirmed' | 'failed'
  timestamp: number
  blockNumber?: number
  signature?: string
  fee: number
  gasCost: number
}

export interface Ledger {
  [address: string]: {
    AXC: number
    BTC: number
    ETH: number
    USDC: number
    SOL: number
    totalSpent: number
    totalEarned: number
  }
}

export class TransactionEngine {
  private ledger: Ledger = {}
  private transactions: Transaction[] = []
  private blockHeight: number = 0
  private pendingTxPool: Transaction[] = []

  private readonly MIN_GAS = 21000
  private readonly GAS_PRICE_BASE = 0.0001
  private readonly MIN_AMOUNT = 0.00001

  constructor() {
    this.initializeLedger()
  }

  private initializeLedger(): void {
    // Initialize genesis ledger
    const genesisAddresses = [
      '0xAURExia1',
      '0xAURExia2',
      '0xAURExia3',
    ]

    genesisAddresses.forEach((addr) => {
      this.ledger[addr] = {
        AXC: 0,
        BTC: 0,
        ETH: 0,
        USDC: 0,
        SOL: 0,
        totalSpent: 0,
        totalEarned: 0,
      }
    })
  }

  async transfer(from: string, to: string, amount: number, token: string = 'AXC'): Promise<Transaction> {
    if (amount < this.MIN_AMOUNT) throw new Error('Amount too small')
    if (!this.ledger[from] || !this.ledger[to]) throw new Error('Invalid wallet address')
    if (this.ledger[from][token as keyof typeof this.ledger[string]] < amount) {
      throw new Error('Insufficient balance')
    }

    const gasCost = this.MIN_GAS * this.GAS_PRICE_BASE
    const totalCost = amount + gasCost

    const tx: Transaction = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from,
      to,
      amount,
      token,
      type: 'transfer',
      status: 'pending',
      timestamp: Date.now(),
      fee: gasCost * 0.1,
      gasCost,
    }

    this.pendingTxPool.push(tx)
    await this.minePendingTransactions()

    return tx
  }

  async stake(address: string, amount: number): Promise<Transaction> {
    const tx: Transaction = {
      id: `stake_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from: address,
      to: 'STAKING_POOL',
      amount,
      token: 'AXC',
      type: 'stake',
      status: 'pending',
      timestamp: Date.now(),
      fee: 0,
      gasCost: this.MIN_GAS * this.GAS_PRICE_BASE,
    }

    this.pendingTxPool.push(tx)
    await this.minePendingTransactions()

    return tx
  }

  async unstake(address: string, amount: number): Promise<Transaction> {
    const tx: Transaction = {
      id: `unstake_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      from: 'STAKING_POOL',
      to: address,
      amount,
      token: 'AXC',
      type: 'unstake',
      status: 'pending',
      timestamp: Date.now(),
      fee: 0,
      gasCost: this.MIN_GAS * this.GAS_PRICE_BASE,
    }

    this.pendingTxPool.push(tx)
    await this.minePendingTransactions()

    return tx
  }

  private async minePendingTransactions(): Promise<void> {
    if (this.pendingTxPool.length === 0) return

    await new Promise((resolve) => setTimeout(resolve, 100))

    this.blockHeight++

    for (const tx of this.pendingTxPool) {
      try {
        this.executeTx(tx)
        tx.status = 'confirmed'
        tx.blockNumber = this.blockHeight
      } catch {
        tx.status = 'failed'
      }
      this.transactions.push(tx)
    }

    this.pendingTxPool = []
  }

  private executeTx(tx: Transaction): void {
    const tokenKey = tx.token as keyof typeof this.ledger[string]

    if (tx.type === 'transfer') {
      this.ledger[tx.from][tokenKey] -= tx.amount + tx.gasCost
      this.ledger[tx.to][tokenKey] += tx.amount
      this.ledger[tx.from].totalSpent += tx.amount
      this.ledger[tx.to].totalEarned += tx.amount
    } else if (tx.type === 'stake') {
      this.ledger[tx.from]['AXC'] -= tx.amount
    } else if (tx.type === 'unstake') {
      this.ledger[tx.to]['AXC'] += tx.amount
    }
  }

  getBalance(address: string): typeof this.ledger[string] | null {
    return this.ledger[address] || null
  }

  getTransactionHistory(address: string): Transaction[] {
    return this.transactions.filter((tx) => tx.from === address || tx.to === address)
  }

  getBlockHeight(): number {
    return this.blockHeight
  }

  getPendingTransactions(): Transaction[] {
    return [...this.pendingTxPool]
  }
}

export const transactionEngine = new TransactionEngine()
