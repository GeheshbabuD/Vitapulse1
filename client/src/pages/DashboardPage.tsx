import React, { useState, useEffect } from 'react'
import { Link } from 'wouter'
import { Heart, Activity, TrendingUp, Settings, Bell, User, Plus } from 'lucide-react'
import { HeartRateChart } from '../components/HeartRateChart'
import { HeartRateCard } from '../components/HeartRateCard'
import { Navigation } from '../components/Navigation'

export function DashboardPage() {
  const [currentHeartRate, setCurrentHeartRate] = useState(72)
  const [isMonitoring, setIsMonitoring] = useState(false)

  // Simulate heart rate updates
  useEffect(() => {
    if (isMonitoring) {
      const interval = setInterval(() => {
        setCurrentHeartRate(prev => {
          const variation = (Math.random() - 0.5) * 10
          return Math.max(50, Math.min(120, Math.round(prev + variation)))
        })
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isMonitoring])

  const mockData = [
    { time: '6:00', heartRate: 65 },
    { time: '8:00', heartRate: 78 },
    { time: '10:00', heartRate: 82 },
    { time: '12:00', heartRate: 76 },
    { time: '14:00', heartRate: 88 },
    { time: '16:00', heartRate: 92 },
    { time: '18:00', heartRate: 74 },
    { time: '20:00', heartRate: 68 },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Hello, User</h1>
            <p className="text-sm text-muted-foreground">Your Heart Rate</p>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="/profile">
              <button data-testid="button-profile" className="p-2 rounded-lg bg-muted hover:bg-muted/80">
                <User className="w-5 h-5 text-muted-foreground" />
              </button>
            </Link>
            <Link href="/alerts">
              <button data-testid="button-alerts" className="p-2 rounded-lg bg-muted hover:bg-muted/80">
                <Bell className="w-5 h-5 text-muted-foreground" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Current Heart Rate */}
        <HeartRateCard 
          heartRate={currentHeartRate}
          isMonitoring={isMonitoring}
          onToggleMonitoring={() => setIsMonitoring(!isMonitoring)}
        />

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-zone-fat-burn" />
              <span className="text-xs text-muted-foreground">Avg BPM</span>
            </div>
            <p className="text-lg font-bold text-foreground mt-1" data-testid="text-avg-bpm">78</p>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4 text-zone-cardio" />
              <span className="text-xs text-muted-foreground">Max BPM</span>
            </div>
            <p className="text-lg font-bold text-foreground mt-1" data-testid="text-max-bpm">94</p>
          </div>
          
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-zone-recovery" />
              <span className="text-xs text-muted-foreground">Rest BPM</span>
            </div>
            <p className="text-lg font-bold text-foreground mt-1" data-testid="text-rest-bpm">62</p>
          </div>
        </div>

        {/* Heart Rate Chart */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Today's Activity</h2>
            <button data-testid="button-view-details" className="text-primary text-sm font-medium">
              View Details
            </button>
          </div>
          <HeartRateChart data={mockData} />
        </div>

        {/* Recent Alerts */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Alerts</h2>
            <Link href="/alerts">
              <button data-testid="button-view-all-alerts" className="text-primary text-sm font-medium">
                View All
              </button>
            </Link>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-zone-cardio rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground" data-testid="text-alert-title">
                  High Heart Rate Alert
                </p>
                <p className="text-xs text-muted-foreground" data-testid="text-alert-time">
                  2 hours ago - 105 BPM
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-2 h-2 bg-zone-fat-burn rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground" data-testid="text-irregular-alert">
                  Irregular Pattern Detected
                </p>
                <p className="text-xs text-muted-foreground" data-testid="text-irregular-time">
                  5 hours ago
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Button */}
        <button 
          data-testid="button-emergency"
          className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold py-4 rounded-xl flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Emergency Alert</span>
        </button>
      </div>

      {/* Navigation */}
      <Navigation />
    </div>
  )
}