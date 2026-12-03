'use client'

import { useState } from 'react'
import { DollarSign, TrendingUp, PieChart, BarChart3, Plus, Download } from 'lucide-react'
import { BarChart, Bar, PieChart as PC, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function FinancePage() {
  const [period, setPeriod] = useState('monthly')

  const expenseData = [
    { category: 'Operations', amount: 45000, percentage: 35 },
    { category: 'Salaries', amount: 58000, percentage: 45 },
    { category: 'Marketing', amount: 15000, percentage: 12 },
    { category: 'Technology', amount: 11000, percentage: 8 },
  ]

  const revenueData = [
    { month: 'Jan', revenue: 120000, target: 100000 },
    { month: 'Feb', revenue: 140000, target: 110000 },
    { month: 'Mar', revenue: 165000, target: 120000 },
    { month: 'Apr', revenue: 190000, target: 130000 },
    { month: 'May', revenue: 210000, target: 140000 },
    { month: 'Jun', revenue: 245000, target: 150000 },
  ]

  const COLORS = ['oklch(0.75 0.18 55)', 'oklch(0.65 0.20 200)', 'oklch(0.55 0.25 290)', 'oklch(0.55 0.22 150)']

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 hologram-text">Finance & Accounting</h1>
            <p className="text-muted-foreground">Monitor revenue, expenses, and financial health</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-secondary rounded-lg flex items-center gap-2 hover:bg-secondary/80">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="cyber-btn px-6 py-2 rounded-lg text-white font-bold flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Invoice
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Revenue', value: '$1.2M', change: '+18%', icon: DollarSign },
            { label: 'Total Expenses', value: '$129K', change: '+5%', icon: TrendingUp },
            { label: 'Net Profit', value: '$945K', change: '+24%', icon: TrendingUp },
            { label: 'Cash on Hand', value: '$450K', change: '+12%', icon: DollarSign },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="hologram-card rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="text-xs text-muted-foreground font-mono">{item.change}</span>
                </div>
                <div className="text-muted-foreground text-sm mb-1">{item.label}</div>
                <div className="text-2xl font-bold">{item.value}</div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 hologram-card rounded-lg p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Revenue vs Target
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.20 0.04 250)" />
                <XAxis dataKey="month" stroke="oklch(0.55 0.03 250)" />
                <YAxis stroke="oklch(0.55 0.03 250)" />
                <Tooltip contentStyle={{ background: 'oklch(0.08 0.025 255)', border: '1px solid oklch(0.75 0.18 55 / 0.3)' }} />
                <Legend />
                <Bar dataKey="revenue" fill="oklch(0.75 0.18 55)" name="Revenue" />
                <Bar dataKey="target" fill="oklch(0.55 0.25 200)" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="hologram-card rounded-lg p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary" />
              Expenses
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PC>
                <Pie data={expenseData} cx="50%" cy="50%" labelLine={false} label={({ name, percentage }) => `${name} ${percentage}%`} outerRadius={80} fill="#8884d8" dataKey="amount">
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PC>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="hologram-card rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Recent Invoices</h3>
          <div className="space-y-3">
            {[
              { id: 'INV-001', client: 'Tech Corp', amount: '$15,000', status: 'Paid', date: 'Jun 15' },
              { id: 'INV-002', client: 'StartupXYZ', amount: '$8,500', status: 'Pending', date: 'Jun 18' },
              { id: 'INV-003', client: 'Enterprise Co', amount: '$24,000', status: 'Paid', date: 'Jun 20' },
            ].map((inv, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <div>
                  <div className="font-semibold">{inv.id}</div>
                  <div className="text-sm text-muted-foreground">{inv.client}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold font-mono">{inv.amount}</div>
                  <span className={`text-xs px-2 py-1 rounded ${inv.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {inv.status}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">{inv.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
