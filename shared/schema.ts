import { pgTable, text, uuid, timestamp, integer, boolean, jsonb } from 'drizzle-orm/pg-core'
import { createInsertSchema } from 'drizzle-zod'
import { z } from 'zod'

// Users table
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  email: text('email').unique().notNull(),
  age: integer('age'),
  gender: text('gender', { enum: ['male', 'female', 'other'] }),
  height: integer('height'), // in cm
  weight: integer('weight'), // in kg
  activity_level: text('activity_level', { enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'] }),
  created_at: timestamp('created_at').defaultNow(),
})

// Heart rate readings table
export const heartRateReadings = pgTable('heart_rate_readings', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').references(() => users.id),
  heart_rate: integer('heart_rate').notNull(),
  timestamp: timestamp('timestamp').defaultNow(),
  activity_type: text('activity_type', { enum: ['resting', 'exercise', 'recovery', 'sleep'] }),
  notes: text('notes'),
})

// Heart rate alerts table
export const heartRateAlerts = pgTable('heart_rate_alerts', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').references(() => users.id),
  alert_type: text('alert_type', { enum: ['high', 'low', 'irregular'] }).notNull(),
  threshold_value: integer('threshold_value').notNull(),
  is_enabled: boolean('is_enabled').default(true),
  created_at: timestamp('created_at').defaultNow(),
})

// Emergency contacts table
export const emergencyContacts = pgTable('emergency_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').references(() => users.id),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  relationship: text('relationship'),
  is_primary: boolean('is_primary').default(false),
})

// Heart rate zones table
export const heartRateZones = pgTable('heart_rate_zones', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').references(() => users.id),
  zone_name: text('zone_name').notNull(), // Recovery, Fat Burn, Cardio, Peak
  min_bpm: integer('min_bpm').notNull(),
  max_bpm: integer('max_bpm').notNull(),
  color: text('color').notNull(),
})

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({ id: true, created_at: true })
export const insertHeartRateReadingSchema = createInsertSchema(heartRateReadings).omit({ id: true, timestamp: true })
export const insertHeartRateAlertSchema = createInsertSchema(heartRateAlerts).omit({ id: true, created_at: true })
export const insertEmergencyContactSchema = createInsertSchema(emergencyContacts).omit({ id: true })
export const insertHeartRateZoneSchema = createInsertSchema(heartRateZones).omit({ id: true })

// Types
export type User = typeof users.$inferSelect
export type InsertUser = z.infer<typeof insertUserSchema>
export type HeartRateReading = typeof heartRateReadings.$inferSelect
export type InsertHeartRateReading = z.infer<typeof insertHeartRateReadingSchema>
export type HeartRateAlert = typeof heartRateAlerts.$inferSelect
export type InsertHeartRateAlert = z.infer<typeof insertHeartRateAlertSchema>
export type EmergencyContact = typeof emergencyContacts.$inferSelect
export type InsertEmergencyContact = z.infer<typeof insertEmergencyContactSchema>
export type HeartRateZone = typeof heartRateZones.$inferSelect
export type InsertHeartRateZone = z.infer<typeof insertHeartRateZoneSchema>