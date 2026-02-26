import { getDailyLogs, getLogByDate, getWeekKey, getWeeklyLearning } from './dailyLogs'

function dateStr(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

/** 过去 N 天（含今天）的起止日期 */
export function getDateRangeDaysAgo(days: number): [string, string] {
  const end = new Date()
  const start = new Date(end)
  start.setDate(start.getDate() - (days - 1))
  return [dateStr(start), dateStr(end)]
}

/** 某天的做菜数（配方数 + 手输菜数） */
function getDishCountForDate(date: string): number {
  const log = getLogByDate(date)
  if (!log) return 0
  return (log.recipeIds?.length ?? 0) + (log.customDishes?.length ?? 0)
}

/** 一段时间内做的菜总数、有记录的天数 */
export function getStatsForRange(start: string, end: string): { totalDishes: number; daysWithActivity: number } {
  const logs = getDailyLogs()
  let totalDishes = 0
  let daysWithActivity = 0
  const d = new Date(start + 'T12:00:00')
  const e = new Date(end + 'T12:00:00')
  while (d <= e) {
    const ds = dateStr(d)
    const log = logs.find((l) => l.date === ds)
    if (log) {
      const count = (log.recipeIds?.length ?? 0) + (log.customDishes?.length ?? 0)
      totalDishes += count
      if (count > 0) daysWithActivity += 1
    }
    d.setDate(d.getDate() + 1)
  }
  return { totalDishes, daysWithActivity }
}

/** 一段时间内「新学会的菜」数量（按周汇总去重） */
export function getLearnedCountForRange(start: string, end: string): number {
  const weekKeys = new Set<string>()
  const d = new Date(start + 'T12:00:00')
  const e = new Date(end + 'T12:00:00')
  while (d <= e) {
    weekKeys.add(getWeekKey(dateStr(d)))
    d.setDate(d.getDate() + 1)
  }
  let total = 0
  weekKeys.forEach((wk) => {
    total += getWeeklyLearning(wk).length
  })
  return total
}

export interface DayActivity {
  date: string
  count: number
}

/** 过去 N 天（含今天）每天的做菜数，用于贡献图。顺序从最早到最近。 */
export function getActivityForGrid(daysBack: number): DayActivity[] {
  const [start, end] = getDateRangeDaysAgo(daysBack)
  const out: DayActivity[] = []
  const d = new Date(start + 'T12:00:00')
  const e = new Date(end + 'T12:00:00')
  while (d <= e) {
    const ds = dateStr(d)
    out.push({ date: ds, count: getDishCountForDate(ds) })
    d.setDate(d.getDate() + 1)
  }
  return out
}

/** 把线性活动数据排成 GitHub 风格：7 行（日~六）× 多列（周），左上角最早 */
export function buildContributionGrid(activities: DayActivity[]): (DayActivity | null)[][] {
  if (activities.length === 0) return []
  const cols = Math.ceil(activities.length / 7)
  const grid: (DayActivity | null)[][] = []
  for (let row = 0; row < 7; row++) {
    const r: (DayActivity | null)[] = []
    for (let col = 0; col < cols; col++) {
      const i = col * 7 + row
      r.push(i < activities.length ? activities[i] : null)
    }
    grid.push(r)
  }
  return grid
}
