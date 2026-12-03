'use client'

import { useState } from 'react'
import { Zap, Plus, Settings, PlayCircle, PauseCircle, Trash2, ArrowRight } from 'lucide-react'

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState([
    { id: 1, name: 'Daily Report', trigger: 'Schedule', actions: 3, status: 'active', runCount: 247 },
    { id: 2, name: 'Lead Scoring', trigger: 'Webhook', actions: 5, status: 'active', runCount: 1843 },
    { id: 3, name: 'Backup Data', trigger: 'Schedule', actions: 2, status: 'inactive', runCount: 156 },
  ])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 hologram-text">Workflow Automation</h1>
            <p className="text-muted-foreground">Create and manage intelligent automations</p>
          </div>
          <button className="cyber-btn px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Workflow
          </button>
        </div>

        <div className="grid gap-6">
          {workflows.map((workflow) => (
            <div key={workflow.id} className="hologram-card rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className={`w-5 h-5 ${workflow.status === 'active' ? 'text-primary' : 'text-muted-foreground'}`} />
                    <h3 className="text-lg font-bold">{workflow.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      workflow.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-muted/50 text-muted-foreground'
                    }`}>
                      {workflow.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>Trigger: {workflow.trigger}</span>
                    <span>Actions: {workflow.actions}</span>
                    <span>Runs: {workflow.runCount}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-secondary rounded-lg transition-all">
                    {workflow.status === 'active' ? (
                      <PauseCircle className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <PlayCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-lg transition-all">
                    <Settings className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button className="p-2 hover:bg-secondary rounded-lg transition-all">
                    <Trash2 className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Workflow Builder</h2>
          <div className="hologram-card rounded-lg p-8">
            <div className="max-w-2xl">
              <div className="space-y-4">
                <div className="bg-secondary/30 rounded-lg p-4 border-l-4 border-primary">
                  <div className="font-semibold mb-2">Trigger</div>
                  <select className="w-full px-3 py-2 bg-secondary rounded text-foreground focus:outline-none">
                    <option>Select trigger type...</option>
                    <option>Schedule</option>
                    <option>Webhook</option>
                    <option>Event</option>
                  </select>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-6 h-6 text-primary transform rotate-90" />
                </div>

                <div className="bg-secondary/30 rounded-lg p-4 border-l-4 border-secondary">
                  <div className="font-semibold mb-2">Conditions</div>
                  <button className="px-4 py-2 bg-primary rounded text-white text-sm font-semibold">
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Condition
                  </button>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-6 h-6 text-primary transform rotate-90" />
                </div>

                <div className="bg-secondary/30 rounded-lg p-4 border-l-4 border-accent">
                  <div className="font-semibold mb-2">Actions</div>
                  <button className="px-4 py-2 bg-primary rounded text-white text-sm font-semibold">
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Action
                  </button>
                </div>
              </div>

              <button className="w-full mt-8 cyber-btn py-3 rounded-lg text-white font-bold">
                Save Workflow
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
