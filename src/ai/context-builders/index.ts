/** AI 上下文数据构建器 - 只发送完成任务所需的最小数据 */

import type { Profile, WeightRecord, WorkoutRecord } from '@/types'

/** 每日饮食建议的上下文 */
export function buildDailyMealPlanContext(data: {
  profile: Profile
  recentWeights: WeightRecord[]
  recentWorkouts: WorkoutRecord[]
}) {
  return {
    age: data.profile.age,
    height: data.profile.height,
    currentWeight: data.profile.currentWeight,
    targetWeight: data.profile.targetWeight,
    targetDate: data.profile.targetDate,
    dietPreference: data.profile.dietPreference,
    recentWeights: data.recentWeights.slice(-7).map((w) => ({
      date: w.date,
      weight: w.weight,
    })),
    recentWorkouts: data.recentWorkouts.slice(-7).map((w) => ({
      date: w.date,
      exercise: w.exercise,
      duration: w.duration,
    })),
  }
}

/** 今日运动建议的上下文 */
export function buildDailyWorkoutContext(data: {
  profile: Profile
  recentWorkouts: WorkoutRecord[]
}) {
  return {
    exerciseLevel: data.profile.exerciseLevel,
    weeklyTrainingDays: data.profile.weeklyTrainingDays,
    recentWorkouts: data.recentWorkouts.slice(-7).map((w) => ({
      date: w.date,
      exercise: w.exercise,
      duration: w.duration,
      fatigue: w.fatigue,
    })),
  }
}

/** 体重预测的上下文 */
export function buildWeightPredictionContext(data: {
  recentWeights: WeightRecord[]
  recentWorkouts: WorkoutRecord[]
  targetWeight: number
}) {
  return {
    recentWeights: data.recentWeights.slice(-14).map((w) => ({
      date: w.date,
      weight: w.weight,
    })),
    recentWorkouts: data.recentWorkouts.slice(-7).map((w) => ({
      date: w.date,
      duration: w.duration,
    })),
    targetWeight: data.targetWeight,
  }
}
