import Dexie, { type EntityTable } from 'dexie'
import type {
  Profile,
  WeightRecord,
  WorkoutRecord,
  MealPlan,
  WeeklyPlan,
  AiGeneration,
  ExportRecord,
} from '@/types'

const db = new Dexie('RebuildMeDB') as Dexie & {
  profiles: EntityTable<Profile, 'id'>
  weightRecords: EntityTable<WeightRecord, 'id'>
  workoutRecords: EntityTable<WorkoutRecord, 'id'>
  mealPlans: EntityTable<MealPlan, 'id'>
  weeklyPlans: EntityTable<WeeklyPlan, 'id'>
  aiGenerations: EntityTable<AiGeneration, 'id'>
  exports: EntityTable<ExportRecord, 'id'>
}

db.version(1).stores({
  profiles: '++id, createdAt',
  weightRecords: '++id, date, createdAt',
  workoutRecords: '++id, date, createdAt',
  mealPlans: '++id, date, createdAt',
  weeklyPlans: '++id, weekStart, createdAt',
  aiGenerations: '++id, type, date, createdAt',
  exports: '++id, exportedAt',
})

export { db }
