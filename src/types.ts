export interface Ingredient {
  name: string
  amount: string
}

export interface Recipe {
  id: string
  name: string
  category?: string
  ingredients: Ingredient[]
  steps: string[]
  note?: string
  createdAt: number
}

export interface DailyLog {
  date: string // YYYY-MM-DD
  recipeIds: string[]
  customDishes?: string[] // 手输入的菜名（可没有配方）
  note?: string
}

/** 每周「新学会的菜」记录 */
export interface WeeklyLearning {
  weekKey: string // 如 "2025-W09"
  dishNames: string[]
}
