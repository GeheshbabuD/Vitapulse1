import type { 
  User, InsertUser, 
  HeartRateReading, InsertHeartRateReading,
  HeartRateAlert, InsertHeartRateAlert,
  EmergencyContact, InsertEmergencyContact,
  HeartRateZone, InsertHeartRateZone
} from '../shared/schema'

export interface IStorage {
  // Users
  createUser(user: InsertUser): Promise<User>
  getUser(id: string): Promise<User | null>
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | null>
  
  // Heart Rate Readings
  createHeartRateReading(reading: InsertHeartRateReading): Promise<HeartRateReading>
  getHeartRateReadings(userId: string, limit?: number): Promise<HeartRateReading[]>
  getHeartRateReadingsByDateRange(userId: string, startDate: Date, endDate: Date): Promise<HeartRateReading[]>
  
  // Heart Rate Alerts
  createHeartRateAlert(alert: InsertHeartRateAlert): Promise<HeartRateAlert>
  getHeartRateAlerts(userId: string): Promise<HeartRateAlert[]>
  updateHeartRateAlert(id: string, alert: Partial<InsertHeartRateAlert>): Promise<HeartRateAlert | null>
  deleteHeartRateAlert(id: string): Promise<boolean>
  
  // Emergency Contacts
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>
  getEmergencyContacts(userId: string): Promise<EmergencyContact[]>
  updateEmergencyContact(id: string, contact: Partial<InsertEmergencyContact>): Promise<EmergencyContact | null>
  deleteEmergencyContact(id: string): Promise<boolean>
  
  // Heart Rate Zones
  createHeartRateZone(zone: InsertHeartRateZone): Promise<HeartRateZone>
  getHeartRateZones(userId: string): Promise<HeartRateZone[]>
  updateHeartRateZone(id: string, zone: Partial<InsertHeartRateZone>): Promise<HeartRateZone | null>
  deleteHeartRateZone(id: string): Promise<boolean>
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: User[] = []
  private heartRateReadings: HeartRateReading[] = []
  private heartRateAlerts: HeartRateAlert[] = []
  private emergencyContacts: EmergencyContact[] = []
  private heartRateZones: HeartRateZone[] = []

  // Users
  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: crypto.randomUUID(),
      name: user.name,
      email: user.email,
      age: user.age ?? null,
      gender: user.gender ?? null,
      height: user.height ?? null,
      weight: user.weight ?? null,
      activity_level: user.activity_level ?? null,
      created_at: new Date(),
    }
    this.users.push(newUser)
    return newUser
  }

  async getUser(id: string): Promise<User | null> {
    return this.users.find(u => u.id === id) || null
  }

  async updateUser(id: string, user: Partial<InsertUser>): Promise<User | null> {
    const index = this.users.findIndex(u => u.id === id)
    if (index === -1) return null
    this.users[index] = { ...this.users[index], ...user }
    return this.users[index]
  }

  // Heart Rate Readings
  async createHeartRateReading(reading: InsertHeartRateReading): Promise<HeartRateReading> {
    const newReading: HeartRateReading = {
      id: crypto.randomUUID(),
      user_id: reading.user_id ?? null,
      heart_rate: reading.heart_rate,
      activity_type: reading.activity_type ?? null,
      notes: reading.notes ?? null,
      timestamp: new Date(),
    }
    this.heartRateReadings.push(newReading)
    return newReading
  }

  async getHeartRateReadings(userId: string, limit?: number): Promise<HeartRateReading[]> {
    const readings = this.heartRateReadings
      .filter(r => r.user_id === userId)
      .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime())
    return limit ? readings.slice(0, limit) : readings
  }

  async getHeartRateReadingsByDateRange(userId: string, startDate: Date, endDate: Date): Promise<HeartRateReading[]> {
    return this.heartRateReadings
      .filter(r => 
        r.user_id === userId &&
        r.timestamp &&
        new Date(r.timestamp) >= startDate &&
        new Date(r.timestamp) <= endDate
      )
      .sort((a, b) => new Date(a.timestamp!).getTime() - new Date(b.timestamp!).getTime())
  }

  // Heart Rate Alerts
  async createHeartRateAlert(alert: InsertHeartRateAlert): Promise<HeartRateAlert> {
    const newAlert: HeartRateAlert = {
      id: crypto.randomUUID(),
      user_id: alert.user_id ?? null,
      alert_type: alert.alert_type,
      threshold_value: alert.threshold_value,
      is_enabled: alert.is_enabled ?? null,
      created_at: new Date(),
    }
    this.heartRateAlerts.push(newAlert)
    return newAlert
  }

  async getHeartRateAlerts(userId: string): Promise<HeartRateAlert[]> {
    return this.heartRateAlerts.filter(a => a.user_id === userId)
  }

  async updateHeartRateAlert(id: string, alert: Partial<InsertHeartRateAlert>): Promise<HeartRateAlert | null> {
    const index = this.heartRateAlerts.findIndex(a => a.id === id)
    if (index === -1) return null
    this.heartRateAlerts[index] = { ...this.heartRateAlerts[index], ...alert }
    return this.heartRateAlerts[index]
  }

  async deleteHeartRateAlert(id: string): Promise<boolean> {
    const index = this.heartRateAlerts.findIndex(a => a.id === id)
    if (index === -1) return false
    this.heartRateAlerts.splice(index, 1)
    return true
  }

  // Emergency Contacts
  async createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact> {
    const newContact: EmergencyContact = {
      id: crypto.randomUUID(),
      user_id: contact.user_id ?? null,
      name: contact.name,
      phone: contact.phone,
      relationship: contact.relationship ?? null,
      is_primary: contact.is_primary ?? null,
    }
    this.emergencyContacts.push(newContact)
    return newContact
  }

  async getEmergencyContacts(userId: string): Promise<EmergencyContact[]> {
    return this.emergencyContacts.filter(c => c.user_id === userId)
  }

  async updateEmergencyContact(id: string, contact: Partial<InsertEmergencyContact>): Promise<EmergencyContact | null> {
    const index = this.emergencyContacts.findIndex(c => c.id === id)
    if (index === -1) return null
    this.emergencyContacts[index] = { ...this.emergencyContacts[index], ...contact }
    return this.emergencyContacts[index]
  }

  async deleteEmergencyContact(id: string): Promise<boolean> {
    const index = this.emergencyContacts.findIndex(c => c.id === id)
    if (index === -1) return false
    this.emergencyContacts.splice(index, 1)
    return true
  }

  // Heart Rate Zones
  async createHeartRateZone(zone: InsertHeartRateZone): Promise<HeartRateZone> {
    const newZone: HeartRateZone = {
      id: crypto.randomUUID(),
      user_id: zone.user_id ?? null,
      zone_name: zone.zone_name,
      min_bpm: zone.min_bpm,
      max_bpm: zone.max_bpm,
      color: zone.color,
    }
    this.heartRateZones.push(newZone)
    return newZone
  }

  async getHeartRateZones(userId: string): Promise<HeartRateZone[]> {
    return this.heartRateZones.filter(z => z.user_id === userId)
  }

  async updateHeartRateZone(id: string, zone: Partial<InsertHeartRateZone>): Promise<HeartRateZone | null> {
    const index = this.heartRateZones.findIndex(z => z.id === id)
    if (index === -1) return null
    this.heartRateZones[index] = { ...this.heartRateZones[index], ...zone }
    return this.heartRateZones[index]
  }

  async deleteHeartRateZone(id: string): Promise<boolean> {
    const index = this.heartRateZones.findIndex(z => z.id === id)
    if (index === -1) return false
    this.heartRateZones.splice(index, 1)
    return true
  }
}