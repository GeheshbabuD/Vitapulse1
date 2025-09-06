import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRoutes } from './routes'
import { MemStorage } from './storage'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const port = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Initialize storage
const storage = new MemStorage()

// Add some default data for demo
async function seedData() {
  try {
    // Create a default user
    const user = await storage.createUser({
      name: 'Demo User',
      email: 'demo@vitapulse.com',
      age: 28,
      gender: 'male',
      height: 175,
      weight: 70,
      activity_level: 'moderate'
    })

    // Add some sample heart rate readings
    const readings = [
      { user_id: user.id, heart_rate: 72, activity_type: 'resting' as const },
      { user_id: user.id, heart_rate: 85, activity_type: 'exercise' as const },
      { user_id: user.id, heart_rate: 68, activity_type: 'recovery' as const },
      { user_id: user.id, heart_rate: 78, activity_type: 'resting' as const },
    ]

    for (const reading of readings) {
      await storage.createHeartRateReading(reading)
    }

    // Add default heart rate zones
    const zones = [
      { user_id: user.id, zone_name: 'Recovery', min_bpm: 50, max_bpm: 60, color: '#10b981' },
      { user_id: user.id, zone_name: 'Fat Burn', min_bpm: 60, max_bpm: 80, color: '#f59e0b' },
      { user_id: user.id, zone_name: 'Cardio', min_bpm: 80, max_bpm: 100, color: '#ef4444' },
      { user_id: user.id, zone_name: 'Peak', min_bpm: 100, max_bpm: 180, color: '#dc2626' },
    ]

    for (const zone of zones) {
      await storage.createHeartRateZone(zone)
    }

    console.log('✅ Demo data seeded successfully')
  } catch (error) {
    console.error('❌ Error seeding data:', error)
  }
}

// API Routes
app.use(createRoutes(storage))

// Serve static files from client build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')))
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'))
  })
}

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    app: 'VitaPulse',
    version: '1.0.0'
  })
})

// Start server
app.listen(port, async () => {
  console.log(`🚀 VitaPulse server running on port ${port}`)
  console.log(`🏥 Health check: http://localhost:${port}/health`)
  
  // Seed demo data
  await seedData()
})