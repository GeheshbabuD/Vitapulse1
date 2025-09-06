import React, { useState } from 'react'
import { User, Edit3, Heart, Activity, TrendingUp, Calendar } from 'lucide-react'
import { Navigation } from '../components/Navigation'

export function ProfilePage() {
  const [user] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    age: 28,
    gender: 'male',
    height: 175, // cm
    weight: 70, // kg
    activity_level: 'moderate'
  })

  const [stats] = useState({
    avgHeartRate: 78,
    restingHeartRate: 62,
    maxHeartRate: 186,
    totalReadings: 1247,
    daysTracked: 45
  })

  const calculateBMI = (weight: number, height: number) => {
    const heightInM = height / 100
    return (weight / (heightInM * heightInM)).toFixed(1)
  }

  const getActivityLevelLabel = (level: string) => {
    const levels: Record<string, string> = {
      sedentary: 'Sedentary',
      light: 'Light',
      moderate: 'Moderate',
      active: 'Active',
      very_active: 'Very Active'
    }
    return levels[level] || level
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">Profile</h1>
            <p className="text-sm text-muted-foreground">Your health information</p>
          </div>
          <button 
            data-testid="button-edit-profile"
            className="p-2 rounded-lg bg-muted hover:bg-muted/80"
          >
            <Edit3 className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="p-4 space-y-6">
        {/* Personal Info */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground" data-testid="text-user-name">{user.name}</h2>
            <p className="text-muted-foreground" data-testid="text-user-email">{user.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground" data-testid="text-user-age">{user.age}</p>
              <p className="text-sm text-muted-foreground">Years Old</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground" data-testid="text-user-bmi">
                {calculateBMI(user.weight, user.height)}
              </p>
              <p className="text-sm text-muted-foreground">BMI</p>
            </div>
          </div>
        </div>

        {/* Physical Stats */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Physical Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Height</span>
              <span className="font-medium text-foreground" data-testid="text-user-height">{user.height} cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Weight</span>
              <span className="font-medium text-foreground" data-testid="text-user-weight">{user.weight} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gender</span>
              <span className="font-medium text-foreground capitalize" data-testid="text-user-gender">{user.gender}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Activity Level</span>
              <span className="font-medium text-foreground" data-testid="text-user-activity">
                {getActivityLevelLabel(user.activity_level)}
              </span>
            </div>
          </div>
        </div>

        {/* Heart Rate Stats */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Heart Rate Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <Heart className="w-6 h-6 text-zone-recovery mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground" data-testid="text-resting-hr">{stats.restingHeartRate}</p>
              <p className="text-xs text-muted-foreground">Resting HR</p>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <Activity className="w-6 h-6 text-zone-fat-burn mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground" data-testid="text-avg-hr">{stats.avgHeartRate}</p>
              <p className="text-xs text-muted-foreground">Average HR</p>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <TrendingUp className="w-6 h-6 text-zone-cardio mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground" data-testid="text-max-hr">{stats.maxHeartRate}</p>
              <p className="text-xs text-muted-foreground">Max HR</p>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground" data-testid="text-days-tracked">{stats.daysTracked}</p>
              <p className="text-xs text-muted-foreground">Days Tracked</p>
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Activity Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Readings</span>
              <span className="font-bold text-foreground" data-testid="text-total-readings">
                {stats.totalReadings.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Average Daily Readings</span>
              <span className="font-bold text-foreground" data-testid="text-daily-avg">
                {Math.round(stats.totalReadings / stats.daysTracked)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            data-testid="button-export-data"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl"
          >
            Export Health Data
          </button>
          
          <button 
            data-testid="button-share-progress"
            className="w-full bg-muted hover:bg-muted/80 text-foreground font-semibold py-3 rounded-xl"
          >
            Share Progress with Doctor
          </button>
        </div>
      </div>

      <Navigation />
    </div>
  )
}