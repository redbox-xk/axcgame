// AXC TOKEN ENGINE - Circulation and Economy
import { blockchain, Transaction } from './index'

export interface TokenMetrics {
  totalSupply: number
  circulatingSupply: number
  stakedSupply: number
  burnedSupply: number
  priceUSD: number
  marketCap: number
}

export class TokenEngine {
  private totalSupply = 1000000000 // 1B AXC
  private circulatingSupply = 500000000
  private stakedSupply = 0
  private burnedSupply = 0
  private priceUSD = 2.84
  private emissions = 100 // AXC per block

  public transferToken(from: string, to: string, amount: number): boolean {
    const tx: Transaction = {
      id: crypto.randomUUID?.() || Date.now().toString(),
      from,
      to,
      amount,
      type: 'transfer',
      timestamp: Date.now(),
    }
    return blockchain.addTransaction(tx)
  }

  public mintToken(to: string, amount: number, reason: string): boolean {
    const tx: Transaction = {
      id: `mint-${Date.now()}`,
      from: 'system',
      to,
      amount,
      type: 'mint',
      timestamp: Date.now(),
      data: { reason },
    }
    this.circulatingSupply += amount
    return blockchain.addTransaction(tx)
  }

  public burnToken(from: string, amount: number): boolean {
    const tx: Transaction = {
      id: `burn-${Date.now()}`,
      from,
      to: 'burn',
      amount,
      type: 'burn',
      timestamp: Date.now(),
    }
    this.burnedSupply += amount
    this.circulatingSupply -= amount
    return blockchain.addTransaction(tx)
  }

  public stakeToken(address: string, amount: number): boolean {
    const tx: Transaction = {
      id: `stake-${Date.now()}`,
      from: address,
      to: 'staking-pool',
      amount,
      type: 'stake',
      timestamp: Date.now(),
    }
    this.stakedSupply += amount
    return blockchain.addTransaction(tx)
  }

  public getMetrics(): TokenMetrics {
    return {
      totalSupply: this.totalSupply,
      circulatingSupply: this.circulatingSupply,
      stakedSupply: this.stakedSupply,
      burnedSupply: this.burnedSupply,
      priceUSD: this.priceUSD,
      marketCap: this.circulatingSupply * this.priceUSD,
    }
  }

  public updatePrice(newPrice: number): void {
    this.priceUSD = Math.max(0.01, newPrice)
  }

  public getAnnualInflation(): number {
    const blocksPerYear = 365 * 24 * 60 * 60 // assuming 1 block per second
    const annualEmission = this.emissions * blocksPerYear
    return (annualEmission / this.circulatingSupply) * 100
  }
}

export const tokenEngine = new TokenEngine()
