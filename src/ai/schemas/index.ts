import { z } from 'zod'

/** 每餐食物 */
export const FoodItemSchema = z.object({
  name: z.string(),
  amount: z.string(),
})

/** 单餐 */
export const MealSchema = z.object({
  type: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  name: z.string(),
  calories: z.number(),
  foods: z.array(FoodItemSchema),
  reason: z.string(),
  alternatives: z.array(z.string()).optional(),
})

/** 每日饮食建议 */
export const DailyMealPlanSchema = z.object({
  date: z.string(),
  summary: z.string(),
  totalCalories: z.number(),
  meals: z.array(MealSchema),
  notes: z.array(z.string()).optional(),
  fallbackReason: z.string().optional(),
})

export type DailyMealPlan = z.infer<typeof DailyMealPlanSchema>

/** 运动建议 */
export const DailyWorkoutSchema = z.object({
  date: z.string(),
  summary: z.string(),
  exercises: z.array(z.object({
    name: z.string(),
    type: z.enum(['strength', 'cardio', 'stretch', 'rest']),
    duration: z.number(),
    intensity: z.enum(['low', 'moderate', 'high']),
    sets: z.number().optional(),
    reps: z.number().optional(),
    reason: z.string(),
  })),
  totalDuration: z.number(),
  notes: z.array(z.string()).optional(),
  fallbackReason: z.string().optional(),
})

export type DailyWorkout = z.infer<typeof DailyWorkoutSchema>

/** 周训练计划 */
export const WeeklyPlanSchema = z.object({
  weekStart: z.string(),
  summary: z.string(),
  days: z.array(z.object({
    day: z.string(),
    type: z.enum(['strength', 'cardio', 'stretch', 'rest', 'active_recovery']),
    duration: z.number(),
    exercises: z.array(z.string()),
    reason: z.string(),
  })),
  notes: z.array(z.string()).optional(),
  fallbackReason: z.string().optional(),
})

export type WeeklyPlan = z.infer<typeof WeeklyPlanSchema>

/** 当天体重预测 */
export const DailyWeightPredictionSchema = z.object({
  date: z.string(),
  predictedRange: z.object({
    low: z.number(),
    high: z.number(),
  }),
  confidence: z.enum(['low', 'moderate', 'high']),
  trend: z.enum(['declining', 'stable', 'rising']),
  explanation: z.string(),
  fallbackReason: z.string().optional(),
})

export type DailyWeightPrediction = z.infer<typeof DailyWeightPredictionSchema>

/** 本周走势预测 */
export const WeeklyWeightTrendSchema = z.object({
  weekStart: z.string(),
  predictedRange: z.object({
    low: z.number(),
    high: z.number(),
  }),
  trend: z.enum(['declining', 'stable', 'rising']),
  averageWeight: z.number().optional(),
  explanation: z.string(),
  fallbackReason: z.string().optional(),
})

export type WeeklyWeightTrend = z.infer<typeof WeeklyWeightTrendSchema>
