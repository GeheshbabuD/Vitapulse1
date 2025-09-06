import React, { useState } from 'react'
import { ChevronRight, Bell, Shield, Smartphone, Heart, Users, Info } from 'lucide-react'
import { Navigation } from '../components/Navigation'

export function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emergencyAlertsEnabled, setEmergencyAlertsEnabled] = useState(true)

  const settingsGroups = [
    {
      title: 'Heart Rate Monitoring',
      items: [
        { 
          icon: Heart, 
          label: 'Heart Rate Zones', 
          description: 'Customize your target zones',
          action: 'navigate'
        },
        { 
          icon: Bell, 
          label: 'Alert Thresholds', 
          description: 'Set high/low BPM alerts',
          action: 'navigate'
        }
      ]
    },
    {
      title: 'Notifications',
      items: [
        { 
          icon: Smartphone, 
          label: 'Push Notifications', 
          description: 'Allow app notifications',
          action: 'toggle',
          enabled: notificationsEnabled,
          onToggle: setNotificationsEnabled
        },
        { 
          icon: Shield, 
          label: 'Emergency Alerts', 
          description: 'Critical health notifications',
          action: 'toggle',
          enabled: emergencyAlertsEnabled,
          onToggle: setEmergencyAlertsEnabled
        }
      ]
    },
    {
      title: 'Emergency',
      items: [
        { 
          icon: Users, 
          label: 'Emergency Contacts', 
          description: 'Manage emergency contacts',
          action: 'navigate'
        }
      ]
    },
    {
      title: 'About',
      items: [
        { 
          icon: Info, 
          label: 'App Version', 
          description: 'VitaPulse v1.0.0',
          action: 'none'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <h1 className="text-xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your VitaPulse preferences</p>
      </div>

      {/* Settings Content */}
      <div className="p-4 space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">{group.title}</h2>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {group.items.map((item, itemIndex) => (
                <div key={itemIndex} className={`p-4 ${itemIndex < group.items.length - 1 ? 'border-b border-border' : ''}`}>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground" data-testid={`text-setting-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        {item.label}
                      </h3>
                      <p className="text-sm text-muted-foreground" data-testid={`text-setting-desc-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        {item.description}
                      </p>
                    </div>
                    <div>
                      {item.action === 'toggle' && (
                        <button
                          data-testid={`toggle-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => item.onToggle?.(!item.enabled)}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            item.enabled ? 'bg-primary' : 'bg-muted'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                            item.enabled ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      )}
                      {item.action === 'navigate' && (
                        <button 
                          data-testid={`button-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                          className="p-2 rounded-lg hover:bg-muted/50"
                        >
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Reset Button */}
        <div className="pt-4">
          <button 
            data-testid="button-reset-settings"
            className="w-full bg-destructive/10 hover:bg-destructive/20 text-destructive font-semibold py-3 rounded-xl border border-destructive/20"
          >
            Reset All Settings
          </button>
        </div>
      </div>

      <Navigation />
    </div>
  )
}