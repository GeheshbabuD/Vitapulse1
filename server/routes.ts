import express from 'express'
import type { IStorage } from './storage'
import { 
  insertUserSchema, 
  insertHeartRateReadingSchema, 
  insertHeartRateAlertSchema,
  insertEmergencyContactSchema,
  insertHeartRateZoneSchema
} from '../shared/schema'

export function createRoutes(storage: IStorage) {
  const router = express.Router()

  // Users
  router.post('/api/users', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body)
      const user = await storage.createUser(userData)
      res.json(user)
    } catch (error) {
      res.status(400).json({ error: 'Invalid user data' })
    }
  })

  router.get('/api/users/:id', async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id)
      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }
      res.json(user)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  router.patch('/api/users/:id', async (req, res) => {
    try {
      const userData = insertUserSchema.partial().parse(req.body)
      const user = await storage.updateUser(req.params.id, userData)
      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }
      res.json(user)
    } catch (error) {
      res.status(400).json({ error: 'Invalid user data' })
    }
  })

  // Heart Rate Readings
  router.post('/api/heart-rate-readings', async (req, res) => {
    try {
      const readingData = insertHeartRateReadingSchema.parse(req.body)
      const reading = await storage.createHeartRateReading(readingData)
      res.json(reading)
    } catch (error) {
      res.status(400).json({ error: 'Invalid reading data' })
    }
  })

  router.get('/api/heart-rate-readings/:userId', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined
      const readings = await storage.getHeartRateReadings(req.params.userId, limit)
      res.json(readings)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  router.get('/api/heart-rate-readings/:userId/range', async (req, res) => {
    try {
      const { startDate, endDate } = req.query
      if (!startDate || !endDate) {
        return res.status(400).json({ error: 'Start date and end date are required' })
      }
      const readings = await storage.getHeartRateReadingsByDateRange(
        req.params.userId,
        new Date(startDate as string),
        new Date(endDate as string)
      )
      res.json(readings)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  // Heart Rate Alerts
  router.post('/api/heart-rate-alerts', async (req, res) => {
    try {
      const alertData = insertHeartRateAlertSchema.parse(req.body)
      const alert = await storage.createHeartRateAlert(alertData)
      res.json(alert)
    } catch (error) {
      res.status(400).json({ error: 'Invalid alert data' })
    }
  })

  router.get('/api/heart-rate-alerts/:userId', async (req, res) => {
    try {
      const alerts = await storage.getHeartRateAlerts(req.params.userId)
      res.json(alerts)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  router.patch('/api/heart-rate-alerts/:id', async (req, res) => {
    try {
      const alertData = insertHeartRateAlertSchema.partial().parse(req.body)
      const alert = await storage.updateHeartRateAlert(req.params.id, alertData)
      if (!alert) {
        return res.status(404).json({ error: 'Alert not found' })
      }
      res.json(alert)
    } catch (error) {
      res.status(400).json({ error: 'Invalid alert data' })
    }
  })

  router.delete('/api/heart-rate-alerts/:id', async (req, res) => {
    try {
      const success = await storage.deleteHeartRateAlert(req.params.id)
      if (!success) {
        return res.status(404).json({ error: 'Alert not found' })
      }
      res.json({ success: true })
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  // Emergency Contacts
  router.post('/api/emergency-contacts', async (req, res) => {
    try {
      const contactData = insertEmergencyContactSchema.parse(req.body)
      const contact = await storage.createEmergencyContact(contactData)
      res.json(contact)
    } catch (error) {
      res.status(400).json({ error: 'Invalid contact data' })
    }
  })

  router.get('/api/emergency-contacts/:userId', async (req, res) => {
    try {
      const contacts = await storage.getEmergencyContacts(req.params.userId)
      res.json(contacts)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  router.patch('/api/emergency-contacts/:id', async (req, res) => {
    try {
      const contactData = insertEmergencyContactSchema.partial().parse(req.body)
      const contact = await storage.updateEmergencyContact(req.params.id, contactData)
      if (!contact) {
        return res.status(404).json({ error: 'Contact not found' })
      }
      res.json(contact)
    } catch (error) {
      res.status(400).json({ error: 'Invalid contact data' })
    }
  })

  router.delete('/api/emergency-contacts/:id', async (req, res) => {
    try {
      const success = await storage.deleteEmergencyContact(req.params.id)
      if (!success) {
        return res.status(404).json({ error: 'Contact not found' })
      }
      res.json({ success: true })
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  // Heart Rate Zones
  router.post('/api/heart-rate-zones', async (req, res) => {
    try {
      const zoneData = insertHeartRateZoneSchema.parse(req.body)
      const zone = await storage.createHeartRateZone(zoneData)
      res.json(zone)
    } catch (error) {
      res.status(400).json({ error: 'Invalid zone data' })
    }
  })

  router.get('/api/heart-rate-zones/:userId', async (req, res) => {
    try {
      const zones = await storage.getHeartRateZones(req.params.userId)
      res.json(zones)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  router.patch('/api/heart-rate-zones/:id', async (req, res) => {
    try {
      const zoneData = insertHeartRateZoneSchema.partial().parse(req.body)
      const zone = await storage.updateHeartRateZone(req.params.id, zoneData)
      if (!zone) {
        return res.status(404).json({ error: 'Zone not found' })
      }
      res.json(zone)
    } catch (error) {
      res.status(400).json({ error: 'Invalid zone data' })
    }
  })

  router.delete('/api/heart-rate-zones/:id', async (req, res) => {
    try {
      const success = await storage.deleteHeartRateZone(req.params.id)
      if (!success) {
        return res.status(404).json({ error: 'Zone not found' })
      }
      res.json({ success: true })
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  })

  return router
}