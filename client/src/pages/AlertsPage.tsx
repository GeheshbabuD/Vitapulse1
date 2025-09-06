import React, { useState } from 'react'
import { Bell, Plus, Settings, AlertTriangle, Heart, TrendingUp } from 'lucide-react'
import { Navigation } from '../components/Navigation'

export function AlertsPage() {
  const [alerts] = useState([
    {
      id: 1,
      type: 'high',
      title: 'High Heart Rate Alert',
      description: 'Heart rate exceeded 105 BPM during rest',
      time: '2 hours ago',
      bpm: 105,
      severity: 'warning'
    },
    {
      id: 2,
      type: 'irregular',
      title: 'Irregular Heart Pattern',
      description: 'Detected irregular rhythm pattern',
      time: '5 hours ago',
      bpm: 78,
      severity: 'info'
    },
    {
      id: 3,
      type: 'low',
      title: 'Low Heart Rate',
      description: 'Heart rate dropped below 50 BPM',
      time: 'Yesterday',
      bpm: 48,
      severity: 'warning'
    }
  ])

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'high': return <TrendingUp className="w-5 h-5 text-zone-cardio" />
      case 'low': return <TrendingUp className="w-5 h-5 text-blue-500 rotate-180" />
      case 'irregular': return <Heart className="w-5 h-5 text-zone-fat-burn" />
      default: return <AlertTriangle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'warning': return 'border-l-zone-cardio bg-zone-cardio/5'
      case 'info': return 'border-l-zone-fat-burn bg-zone-fat-burn/5'
      default: return 'border-l-muted bg-muted/5'
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Heart Rate Alerts</h1>
            <p className="text-sm text-muted-foreground">Recent notifications and warnings</p>
          </div>
          <button 
            data-testid="button-alert-settings"
            className="p-2 rounded-lg bg-muted hover:bg-muted/80"
          >
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <Bell className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-lg font-bold text-foreground" data-testid="text-total-alerts">8</p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <AlertTriangle className="w-6 h-6 text-zone-cardio mx-auto mb-2" />
            <p className="text-lg font-bold text-foreground" data-testid="text-high-alerts">3</p>
            <p className="text-xs text-muted-foreground">High Priority</p>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border text-center">
            <TrendingUp className="w-6 h-6 text-zone-fat-burn mx-auto mb-2" />
            <p className="text-lg font-bold text-foreground" data-testid="text-pattern-alerts">2</p>
            <p className="text-xs text-muted-foreground">Patterns</p>
          </div>
        </div>

        {/* Alert List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Alerts</h2>
            <button 
              data-testid="button-mark-all-read"
              className="text-primary text-sm font-medium"
            >
              Mark All Read
            </button>
          </div>

          {alerts.map((alert) => (
            <div 
              key={alert.id}
              className={`bg-card rounded-xl p-4 border-l-4 border border-border ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground" data-testid={`text-alert-title-${alert.id}`}>
                      {alert.title}
                    </h3>
                    <span className="text-xs text-muted-foreground" data-testid={`text-alert-time-${alert.id}`}>
                      {alert.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2" data-testid={`text-alert-description-${alert.id}`}>
                    {alert.description}
                  </p>
                  <div className="flex items-center space-x-4">
                    <span className="text-xs bg-muted px-2 py-1 rounded font-medium" data-testid={`text-alert-bpm-${alert.id}`}>
                      {alert.bpm} BPM
                    </span>
                    <button 
                      data-testid={`button-view-details-${alert.id}`}
                      className="text-xs text-primary font-medium"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Configure Alerts Button */}
        <button 
          data-testid="button-configure-alerts"
          className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Configure New Alert</span>
        </button>
      </div>

      <Navigation />
    </div>
  )
}