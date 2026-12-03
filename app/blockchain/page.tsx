'use client'

import { useState } from 'react'
import { Coins, Zap, TrendingUp, Lock, ArrowRightLeft } from 'lucide-react'

export default function BlockchainPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const tokens = [
    { symbol: 'AXC', name: 'Aurexia Coin', price: 2.84, marketCap: '$142M', volume24h: '$8.5M', change24h: '+12.4%' },
    { symbol: 'AXLP', name: 'AurexiaLP', price: 3.12, marketCap: '$78M', volume24h: '$2.1M', change24h: '+5.2%' },
    { symbol: 'AXGOV', name: 'Governance', price: 18.50, marketCap: '$925M', volume24h: '$45M', change24h: '+8.9%' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 hologram-text">Blockchain Center</h1>
          <p className="text-muted-foreground mb-8">Manage tokens, staking, DEX, and governance</p>
        </div>

        <div className="flex gap-2 mb-8 border-b border-border/30">
          {['overview', 'tokens', 'staking', 'dex', 'dao'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold transition-all border-b-2 ${
                activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Total Value Locked', value: '$2.8B', change: '+34%', icon: Lock },
              { label: 'Daily Volume', value: '$156M', change: '+22%', icon: ArrowRightLeft },
              { label: 'Active Validators', value: '1,247', change: '+5', icon: Zap },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="hologram-card rounded-lg p-6">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <div className="text-muted-foreground text-sm mb-2">{item.label}</div>
                  <div className="text-3xl font-bold">{item.value}</div>
                  <div className="text-xs text-emerald-500 mt-2">{item.change}</div>
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'tokens' && (
          <div className="hologram-card rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Coins className="w-5 h-5 text-primary" />
              Aurexia Tokens
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Token</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Price</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Market Cap</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Volume 24h</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Change</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((token, i) => (
                    <tr key={i} className="border-b border-border/30 hover:bg-secondary/30">
                      <td className="py-4 px-4">
                        <div className="font-semibold">{token.symbol}</div>
                        <div className="text-xs text-muted-foreground">{token.name}</div>
                      </td>
                      <td className="py-4 px-4 font-mono">${token.price.toFixed(2)}</td>
                      <td className="py-4 px-4 font-mono">{token.marketCap}</td>
                      <td className="py-4 px-4 font-mono">{token.volume24h}</td>
                      <td className="py-4 px-4 text-emerald-500 font-semibold">{token.change24h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'staking' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="hologram-card rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Your Stakes
              </h3>
              <div className="space-y-4">
                <div className="bg-secondary/30 rounded-lg p-4">
                  <div className="flex justify-between mb-2">
                    <span>AXC Stake</span>
                    <span className="font-bold">50,000 AXC</span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">APY: 28.5%</div>
                  <button className="w-full py-2 bg-primary rounded-lg font-semibold text-sm hover:bg-primary/90">
                    Manage Stake
                  </button>
                </div>
              </div>
            </div>
            <div className="hologram-card rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4">Earned Rewards</h3>
              <div className="text-3xl font-bold mb-4">14,250 AXC</div>
              <button className="w-full cyber-btn py-3 rounded-lg text-white font-bold">
                Claim Rewards
              </button>
            </div>
          </div>
        )}

        {activeTab === 'dex' && (
          <div className="hologram-card rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Decentralized Exchange</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">From</label>
                <input type="number" placeholder="0.00" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none" />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">To</label>
                <input type="number" placeholder="0.00" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none" />
              </div>
            </div>
            <button className="w-full mt-4 cyber-btn py-3 rounded-lg text-white font-bold">Swap</button>
          </div>
        )}
      </div>
    </div>
  )
}
