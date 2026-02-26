import type { Recipe, DailyLog, WeeklyLearning } from '../types'

const RECIPES_KEY = 'recipe-pwa-recipes'
const LOGS_KEY = 'recipe-pwa-daily-logs'
const WEEKLY_LEARNING_KEY = 'recipe-pwa-weekly-learning'

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function saveJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadRecipes(): Recipe[] {
  return loadJson<Recipe[]>(RECIPES_KEY, [])
}

export function saveRecipes(recipes: Recipe[]): void {
  saveJson(RECIPES_KEY, recipes)
}

export function loadDailyLogs(): DailyLog[] {
  return loadJson<DailyLog[]>(LOGS_KEY, [])
}

export function saveDailyLogs(logs: DailyLog[]): void {
  saveJson(LOGS_KEY, logs)
}

export function loadWeeklyLearning(): WeeklyLearning[] {
  return loadJson<WeeklyLearning[]>(WEEKLY_LEARNING_KEY, [])
}

export function saveWeeklyLearning(list: WeeklyLearning[]): void {
  saveJson(WEEKLY_LEARNING_KEY, list)
}
