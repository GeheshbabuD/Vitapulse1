import React from 'react'
import { Link } from 'wouter'
import { Heart, Activity, Shield, BarChart3 } from 'lucide-react'

export function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-2xl shadow-lg p-8 text-center">
        {/* Logo Section */}
        <div className="mb-8">
          <div className="mx-auto w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4">
            <Heart className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">VitaPulse</h1>
          <p className="text-muted-foreground text-sm mt-2">Your heart's health companion</p>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Real-time Monitoring</h3>
              <p className="text-xs text-muted-foreground">Track your heart rate continuously</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Smart Alerts</h3>
              <p className="text-xs text-muted-foreground">Get notified of irregular patterns</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Health Analytics</h3>
              <p className="text-xs text-muted-foreground">View trends and insights</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Link href="/dashboard">
          <button 
            data-testid="button-get-started"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl transition-colors"
          >
            Get Started
          </button>
        </Link>
        
        <p className="text-xs text-muted-foreground mt-4">
          Start monitoring your heart health today
        </p>
      </div>
    </div>
  )
}