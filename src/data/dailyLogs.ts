import type { DailyLog } from '../types'
import { loadDailyLogs, saveDailyLogs, loadWeeklyLearning, saveWeeklyLearning } from './storage'

function normalizeLog(log: DailyLog): DailyLog {
  return {
    ...log,
    customDishes: log.customDishes ?? []
  }
}

export function getDailyLogs(): DailyLog[] {
  return loadDailyLogs().map(normalizeLog)
}

export function getLogByDate(date: string): DailyLog | undefined {
  const log = getDailyLogs().find((l) => l.date === date)
  return log ? normalizeLog(log) : undefined
}

export function setLogForDate(
  date: string,
  recipeIds: string[],
  customDishes?: string[],
  note?: string
): DailyLog {
  const logs = getDailyLogs()
  const existing = logs.findIndex((l) => l.date === date)
  const current = existing >= 0 ? logs[existing] : null
  const newLog: DailyLog = {
    date,
    recipeIds,
    customDishes: customDishes ?? current?.customDishes ?? [],
    note
  }
  if (existing >= 0) {
    logs[existing] = newLog
  } else {
    logs.push(newLog)
    logs.sort((a, b) => b.date.localeCompare(a.date))
  }
  saveDailyLogs(logs)
  return newLog
}

export function addRecipeToDate(date: string, recipeId: string): DailyLog {
  const current = getLogByDate(date)
  const ids = current ? [...current.recipeIds] : []
  if (!ids.includes(recipeId)) ids.push(recipeId)
  return setLogForDate(date, ids, current?.customDishes, current?.note)
}

export function removeRecipeFromDate(date: string, recipeId: string): DailyLog | null {
  const current = getLogByDate(date)
  if (!current) return null
  const ids = current.recipeIds.filter((id) => id !== recipeId)
  const customs = current.customDishes ?? []
  if (ids.length === 0 && customs.length === 0) {
    const logs = getDailyLogs().filter((l) => l.date !== date)
    saveDailyLogs(logs)
    return null
  }
  return setLogForDate(date, ids, customs, current.note)
}

export function addCustomDishToDate(date: string, name: string): DailyLog {
  const current = getLogByDate(date)
  const names = current?.customDishes ? [...current.customDishes] : []
  const trimmed = name.trim()
  if (trimmed && !names.includes(trimmed)) names.push(trimmed)
  return setLogForDate(
    date,
    current?.recipeIds ?? [],
    names,
    current?.note
  )
}

export function removeCustomDishFromDate(date: string, name: string): DailyLog | null {
  const current = getLogByDate(date)
  if (!current || !current.customDishes?.length) return null
  const names = current.customDishes.filter((n) => n !== name)
  const recipeIds = current.recipeIds
  if (recipeIds.length === 0 && names.length === 0) {
    const logs = getDailyLogs().filter((l) => l.date !== date)
    saveDailyLogs(logs)
    return null
  }
  return setLogForDate(date, recipeIds, names, current.note)
}

export function todayStr(): string {
  const d = new Date()
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

/** 某日期所在周的 ISO 周次，如 "2025-W09" */
export function getWeekKey(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  const thursday = new Date(d)
  thursday.setDate(d.getDate() - d.getDay() + 3)
  const jan1 = new Date(thursday.getFullYear(), 0, 1)
  const weekNo = 1 + Math.round((thursday.getTime() - jan1.getTime()) / 86400000 / 7)
  return `${thursday.getFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

/** 某周的起止日期 [startYYYY-MM-DD, endYYYY-MM-DD] */
export function getWeekRange(weekKey: string): [string, string] {
  const [y, w] = weekKey.split('-W').map(Number)
  const jan1 = new Date(y, 0, 1)
  const firstThu = new Date(jan1)
  firstThu.setDate(jan1.getDate() - jan1.getDay() + 3)
  const start = new Date(firstThu)
  start.setDate(firstThu.getDate() + (w - 1) * 7 - 3)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const fmt = (d: Date) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
  return [fmt(start), fmt(end)]
}

/** 某周内所有日期 YYYY-MM-DD */
export function getDatesInWeek(weekKey: string): string[] {
  const [start, end] = getWeekRange(weekKey)
  const out: string[] = []
  const d = new Date(start + 'T12:00:00')
  const e = new Date(end + 'T12:00:00')
  while (d <= e) {
    out.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'))
    d.setDate(d.getDate() + 1)
  }
  return out
}

/** 某周内所有每日记录 */
export function getLogsInWeek(weekKey: string): DailyLog[] {
  const dates = getDatesInWeek(weekKey)
  const logs = getDailyLogs()
  return dates.map((d) => logs.find((l) => l.date === d)).filter(Boolean) as DailyLog[]
}

/** 本周「新学会的菜」列表 */
export function getWeeklyLearning(weekKey: string): string[] {
  const list = loadWeeklyLearning()
  const w = list.find((x) => x.weekKey === weekKey)
  return w ? w.dishNames : []
}

export function setWeeklyLearning(weekKey: string, dishNames: string[]): void {
  const list = loadWeeklyLearning()
  const i = list.findIndex((x) => x.weekKey === weekKey)
  const entry = { weekKey, dishNames }
  if (i >= 0) list[i] = entry
  else list.push(entry)
  list.sort((a, b) => b.weekKey.localeCompare(a.weekKey))
  saveWeeklyLearning(list)
}

export function addWeeklyLearningDish(weekKey: string, name: string): void {
  const current = getWeeklyLearning(weekKey)
  const trimmed = name.trim()
  if (trimmed && !current.includes(trimmed)) {
    setWeeklyLearning(weekKey, [...current, trimmed])
  }
}

export function removeWeeklyLearningDish(weekKey: string, name: string): void {
  const current = getWeeklyLearning(weekKey).filter((n) => n !== name)
  setWeeklyLearning(weekKey, current)
}
