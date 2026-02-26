import type { Recipe } from '../types'
import { loadRecipes, saveRecipes } from './storage'

const sampleRecipes: Recipe[] = [
  {
    id: '1',
    name: '番茄炒蛋',
    category: '家常菜',
    ingredients: [
      { name: '番茄', amount: '2个' },
      { name: '鸡蛋', amount: '3个' },
      { name: '盐', amount: '适量' },
      { name: '糖', amount: '少许' },
      { name: '葱花', amount: '适量' }
    ],
    steps: [
      '番茄洗净切块，鸡蛋打散加少许盐。',
      '热锅少油，先炒蛋至凝固盛出。',
      '再下番茄翻炒出汁，加盐、糖调味。',
      '倒入鸡蛋翻炒均匀，撒葱花出锅。'
    ],
    note: '番茄不要炒太久，保留一点块状更好吃。',
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: '2',
    name: '青椒肉丝',
    category: '家常菜',
    ingredients: [
      { name: '猪里脊', amount: '200g' },
      { name: '青椒', amount: '2个' },
      { name: '姜蒜', amount: '适量' },
      { name: '生抽、料酒、淀粉', amount: '适量' }
    ],
    steps: [
      '里脊切丝，用料酒、生抽、淀粉抓匀腌10分钟。',
      '青椒去籽切丝，姜蒜切末。',
      '热锅冷油滑炒肉丝至变色盛出。',
      '爆香姜蒜，下青椒炒断生，再下肉丝，加生抽快炒出锅。'
    ],
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: '3',
    name: '蛋炒饭',
    category: '主食',
    ingredients: [
      { name: '隔夜米饭', amount: '1碗' },
      { name: '鸡蛋', amount: '1～2个' },
      { name: '葱花、盐、生抽', amount: '适量' }
    ],
    steps: [
      '米饭用勺子拨散。鸡蛋打散。',
      '锅烧热下油，先炒蛋至凝固盛出。',
      '再下米饭中火炒散，加盐、少许生抽。',
      '倒回鸡蛋、葱花翻炒均匀即可。'
    ],
    note: '隔夜饭水分少，炒出来更粒粒分明。',
    createdAt: Date.now() - 86400000
  }
]

function ensureSampleData(recipes: Recipe[]): Recipe[] {
  if (recipes.length > 0) return recipes
  saveRecipes(sampleRecipes)
  return sampleRecipes
}

export function getRecipes(): Recipe[] {
  return ensureSampleData(loadRecipes())
}

export function getRecipeById(id: string): Recipe | undefined {
  return getRecipes().find((r) => r.id === id)
}

export function searchRecipes(keyword: string): Recipe[] {
  const list = getRecipes()
  if (!keyword.trim()) return list
  const k = keyword.trim().toLowerCase()
  return list.filter((r) => r.name.toLowerCase().includes(k))
}

export function addRecipe(recipe: Omit<Recipe, 'id' | 'createdAt'>): Recipe {
  const list = getRecipes()
  const id = String(Date.now())
  const newRecipe: Recipe = {
    ...recipe,
    id,
    createdAt: Date.now()
  }
  list.push(newRecipe)
  saveRecipes(list)
  return newRecipe
}

export function updateRecipe(id: string, recipe: Omit<Recipe, 'id' | 'createdAt'>): Recipe | null {
  const list = getRecipes()
  const i = list.findIndex((r) => r.id === id)
  if (i < 0) return null
  list[i] = { ...recipe, id, createdAt: list[i].createdAt }
  saveRecipes(list)
  return list[i]
}

export function deleteRecipe(id: string): boolean {
  const list = getRecipes().filter((r) => r.id !== id)
  if (list.length === loadRecipes().length) return false
  saveRecipes(list)
  return true
}
