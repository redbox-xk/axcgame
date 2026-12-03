'use client'

import { useState } from 'react'
import { Settings, Bell, Lock, User, Building, Palette, Save } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account')

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'organization', label: 'Organization', icon: Building },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-2 hologram-text">Settings</h1>
        <p className="text-muted-foreground mb-8">Manage your Aurexia Universe preferences</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="hologram-card rounded-lg p-6 h-fit">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-secondary'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'account' && (
              <div className="hologram-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input type="text" defaultValue="John Doe" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address</label>
                    <input type="email" defaultValue="john@aurexia.com" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Bio</label>
                    <textarea defaultValue="Founder of Aurexia Universe OS" rows={4} className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <button className="cyber-btn px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="hologram-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-semibold">Two-Factor Authentication</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-secondary peer-checked:bg-primary rounded-full peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                      </label>
                    </div>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>

                  <div>
                    <button className="cyber-btn px-6 py-3 rounded-lg text-white font-bold">
                      Change Password
                    </button>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Active Sessions</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <span>Chrome on MacOS</span>
                        <button className="text-sm text-red-500 hover:text-red-400">Revoke</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="hologram-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {['Email Notifications', 'Push Notifications', 'SMS Alerts', 'Weekly Digest'].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                      <span>{notif}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={i < 2} className="sr-only peer" />
                        <div className="w-11 h-6 bg-secondary peer-checked:bg-primary rounded-full peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="hologram-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Appearance</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-3">Theme</label>
                    <div className="flex gap-3">
                      <button className="px-6 py-3 bg-primary rounded-lg text-white font-semibold">Dark</button>
                      <button className="px-6 py-3 bg-secondary rounded-lg text-muted-foreground font-semibold">Light</button>
                      <button className="px-6 py-3 bg-secondary rounded-lg text-muted-foreground font-semibold">Auto</button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-3">Font Size</label>
                    <select className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none">
                      <option>Small</option>
                      <option selected>Regular</option>
                      <option>Large</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'organization' && (
              <div className="hologram-card rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Organization Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Organization Name</label>
                    <input type="text" defaultValue="Aurexia Inc" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Domain</label>
                    <input type="text" defaultValue="aurexia.com" className="w-full px-4 py-3 bg-secondary rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <button className="cyber-btn px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
