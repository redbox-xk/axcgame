'use client'

import { Shield, CheckCircle, AlertCircle, Clock, FileText, Filter } from 'lucide-react'

export default function CompliancePage() {
  const auditLogs = [
    { id: 1, action: 'User Login', user: 'alice@company.com', timestamp: '2 hours ago', status: 'success', resource: 'Authentication' },
    { id: 2, action: 'Document Downloaded', user: 'bob@startup.io', timestamp: '4 hours ago', status: 'success', resource: 'Finance' },
    { id: 3, action: 'Permission Changed', user: 'admin@system.com', timestamp: '1 day ago', status: 'success', resource: 'Access Control' },
    { id: 4, action: 'Failed Login Attempt', user: 'unknown@attacker.com', timestamp: '3 days ago', status: 'failed', resource: 'Security' },
    { id: 5, action: 'Data Export', user: 'carol@company.com', timestamp: '5 days ago', status: 'success', resource: 'Exports' },
  ]

  const complianceStatus = [
    { framework: 'GDPR', status: 'compliant', score: 98, icon: CheckCircle },
    { framework: 'SOC2', status: 'compliant', score: 95, icon: CheckCircle },
    { framework: 'ISO27001', status: 'pending', score: 88, icon: Clock },
    { framework: 'HIPAA', status: 'compliant', score: 92, icon: CheckCircle },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div>
          <h1 className="text-4xl font-bold mb-2 hologram-text">Compliance & Audit</h1>
          <p className="text-muted-foreground mb-8">Maintain regulatory compliance and audit trail</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {complianceStatus.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="hologram-card rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-6 h-6 ${item.status === 'compliant' ? 'text-emerald-500' : 'text-warning'}`} />
                  <span className="text-sm font-semibold text-muted-foreground">{item.framework}</span>
                </div>
                <div className="text-2xl font-bold mb-2">{item.score}%</div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  item.status === 'compliant' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-warning/20 text-warning'
                }`}>
                  {item.status}
                </span>
              </div>
            )
          })}
        </div>

        <div className="hologram-card rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Audit Log
            </h3>
            <button className="px-4 py-2 bg-secondary rounded-lg flex items-center gap-2 hover:bg-secondary/80">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Action</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">User</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Resource</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border/30 hover:bg-secondary/30">
                    <td className="py-4 px-4 font-semibold">{log.action}</td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{log.user}</td>
                    <td className="py-4 px-4 text-sm">{log.resource}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex w-fit ${
                        log.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {log.status === 'success' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
                        {log.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="hologram-card rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Security Incidents
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Multiple Failed Login Attempts</div>
                <div className="text-sm text-muted-foreground">3 failed attempts from IP 192.168.x.x - Automatically blocked</div>
                <div className="text-xs text-muted-foreground mt-1">Detected 3 days ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
