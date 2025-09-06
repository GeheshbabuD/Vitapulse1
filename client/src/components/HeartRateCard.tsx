import React from 'react'
import { Heart, Play, Pause } from 'lucide-react'

interface HeartRateCardProps {
  heartRate: number
  isMonitoring: boolean
  onToggleMonitoring: () => void
}

export function HeartRateCard({ heartRate, isMonitoring, onToggleMonitoring }: HeartRateCardProps) {
  const getHeartRateZone = (bpm: number) => {
    if (bpm < 60) return { zone: 'Recovery', color: 'text-zone-recovery', bg: 'bg-zone-recovery/10' }
    if (bpm < 80) return { zone: 'Fat Burn', color: 'text-zone-fat-burn', bg: 'bg-zone-fat-burn/10' }
    if (bpm < 100) return { zone: 'Cardio', color: 'text-zone-cardio', bg: 'bg-zone-cardio/10' }
    return { zone: 'Peak', color: 'text-zone-peak', bg: 'bg-zone-peak/10' }
  }

  const zone = getHeartRateZone(heartRate)

  return (
    <div className="bg-card rounded-2xl p-6 border border-border relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Current Heart Rate</h2>
            <p className="text-sm text-muted-foreground">Live monitoring</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${zone.bg} ${zone.color}`}>
            {zone.zone} Zone
          </div>
        </div>

        {/* Heart Rate Display */}
        <div className="flex items-center justify-center mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Heart 
                className={`w-12 h-12 text-primary ${isMonitoring ? 'pulse-animation' : ''}`} 
                fill="currentColor"
              />
            </div>
            <div className="text-4xl font-bold text-foreground mb-1" data-testid="text-heart-rate">
              {heartRate}
            </div>
            <div className="text-sm text-muted-foreground">BPM</div>
          </div>
        </div>

        {/* Control Button */}
        <button
          data-testid="button-toggle-monitoring"
          onClick={onToggleMonitoring}
          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors ${
            isMonitoring 
              ? 'bg-destructive hover:bg-destructive/90 text-destructive-foreground' 
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          }`}
        >
          {isMonitoring ? (
            <>
              <Pause className="w-4 h-4" />
              <span>Stop Monitoring</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Start Monitoring</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}