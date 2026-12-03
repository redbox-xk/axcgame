'use client'

import { useState } from 'react'
import { Users, Plus, Search, Filter, Mail, Phone, TrendingUp, MoreVertical, ArrowUpRight } from 'lucide-react'

export default function CRMPage() {
  const [searchQuery, setSearchQuery] = useState('')
  
  const contacts = [
    { id: 1, name: 'Alice Johnson', email: 'alice@company.com', phone: '+1-555-0101', company: 'Tech Corp', status: 'Active', value: '$150K', lastInteraction: '2 days ago' },
    { id: 2, name: 'Bob Smith', email: 'bob@startup.io', phone: '+1-555-0102', company: 'StartupXYZ', status: 'Prospect', value: '$50K', lastInteraction: '1 week ago' },
    { id: 3, name: 'Carol White', email: 'carol@enterprise.com', phone: '+1-555-0103', company: 'Enterprise Co', status: 'Active', value: '$500K', lastInteraction: 'Today' },
    { id: 4, name: 'David Lee', email: 'david@venture.com', phone: '+1-555-0104', company: 'Venture Lab', status: 'Negotiating', value: '$200K', lastInteraction: '3 days ago' },
    { id: 5, name: 'Emma Davis', email: 'emma@innovative.io', phone: '+1-555-0105', company: 'InnovateLabs', status: 'Active', value: '$100K', lastInteraction: 'Yesterday' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 hologram-text">Customer Relations</h1>
            <p className="text-muted-foreground">Manage relationships and track customer interactions</p>
          </div>
          <button className="cyber-btn px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Contact
          </button>
        </div>

        <div className="hologram-card rounded-lg p-6 mb-8">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <button className="px-4 py-3 bg-secondary rounded-lg flex items-center gap-2 hover:bg-secondary/80 transition-all">
              <Filter className="w-5 h-5" />
              Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Company</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Value</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Last Interaction</th>
                  <th className="text-right py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact.id} className="border-b border-border/30 hover:bg-secondary/30 transition-all">
                    <td className="py-4 px-4">
                      <div className="font-semibold">{contact.name}</div>
                      <div className="text-sm text-muted-foreground">{contact.email}</div>
                    </td>
                    <td className="py-4 px-4 text-sm">{contact.company}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        contact.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' :
                        contact.status === 'Prospect' ? 'bg-primary/20 text-primary' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {contact.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold">{contact.value}</td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{contact.lastInteraction}</td>
                    <td className="py-4 px-4 text-right">
                      <button className="p-1 hover:bg-secondary rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="hologram-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-primary" />
              <ArrowUpRight className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-muted-foreground text-sm mb-2">Total Contacts</div>
            <div className="text-3xl font-bold">847</div>
            <div className="text-xs text-emerald-500 mt-2">+12% from last month</div>
          </div>

          <div className="hologram-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-secondary" />
              <ArrowUpRight className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-muted-foreground text-sm mb-2">Pipeline Value</div>
            <div className="text-3xl font-bold">$2.5M</div>
            <div className="text-xs text-emerald-500 mt-2">+28% conversion rate</div>
          </div>

          <div className="hologram-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <Mail className="w-8 h-8 text-accent" />
              <ArrowUpRight className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-muted-foreground text-sm mb-2">Active Campaigns</div>
            <div className="text-3xl font-bold">12</div>
            <div className="text-xs text-emerald-500 mt-2">32% open rate</div>
          </div>
        </div>
      </div>
    </div>
  )
}
