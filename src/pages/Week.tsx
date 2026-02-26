import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getWeekKey,
  todayStr,
  getLogsInWeek,
  getDatesInWeek,
  getWeeklyLearning,
  addWeeklyLearningDish,
  removeWeeklyLearningDish
} from '../data/dailyLogs'
import { getRecipeById } from '../data/recipes'

function formatWeekLabel(weekKey: string): string {
  const [y, w] = weekKey.split('-W')
  return `${y} 年第 ${w} 周`
}

export default function Week() {
  const navigate = useNavigate()
  const today = todayStr()
  const weekKey = getWeekKey(today)
  const [newLearnInput, setNewLearnInput] = useState('')

  const logs = getLogsInWeek(weekKey)
  const learned = getWeeklyLearning(weekKey)
  const dates = getDatesInWeek(weekKey)

  const allDishNames = new Set<string>()
  logs.forEach((log) => {
    log.recipeIds.forEach((id) => {
      const r = getRecipeById(id)
      if (r) allDishNames.add(r.name)
    })
    ;(log.customDishes ?? []).forEach((n) => allDishNames.add(n))
  })
  const cookedThisWeek = Array.from(allDishNames).sort()

  const addLearned = () => {
    if (!newLearnInput.trim()) return
    addWeeklyLearningDish(weekKey, newLearnInput.trim())
    setNewLearnInput('')
  }

  const removeLearned = (name: string) => {
    removeWeeklyLearningDish(weekKey, name)
  }

  return (
    <>
      <h1 className="page-title">本周</h1>
      <p className="date-label" style={{ marginTop: -8 }}>{formatWeekLabel(weekKey)}</p>

      <section className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>🆕 本周新学会的菜</h3>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)' }}>像 GitHub 贡献图一样，记录这周新学的菜</p>
        <div className="custom-add-row">
          <input
            type="text"
            className="search-input"
            placeholder="输入菜名"
            value={newLearnInput}
            onChange={(e) => setNewLearnInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addLearned()}
          />
          <button type="button" className="btn-add" onClick={addLearned}>添加</button>
        </div>
        {learned.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
            {learned.map((name) => (
              <span key={name} className="chip" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {name}
                <button type="button" className="btn-remove" style={{ padding: 2 }} onClick={() => removeLearned(name)}>×</button>
              </span>
            ))}
          </div>
        ) : (
          <p className="empty-state" style={{ padding: 12, margin: 0 }}>暂无，上面输入后添加</p>
        )}
      </section>

      <section className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>📋 本周做过的菜</h3>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--text-muted)' }}>根据每日记录自动汇总</p>
        {cookedThisWeek.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {cookedThisWeek.map((name) => (
              <span key={name} className="chip">{name}</span>
            ))}
          </div>
        ) : (
          <p className="empty-state" style={{ padding: 12, margin: 0 }}>本周还没有记录，去「记录」里记一笔</p>
        )}
      </section>

      <section className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>本周每日记录</h3>
        <div className="recipe-list">
          {dates.map((d) => {
            const log = logs.find((l) => l.date === d)
            const names = log
              ? [
                  ...(log.recipeIds.map((id) => getRecipeById(id)).filter(Boolean).map((r) => r!.name) ?? []),
                  ...(log.customDishes ?? [])
                ]
              : []
            const label = d === today ? '今天' : d.slice(5)
            return (
              <button
                key={d}
                type="button"
                className="recipe-item"
                style={{ textAlign: 'left', width: '100%' }}
                onClick={() => navigate('/log', { state: { openDate: d } })}
              >
                <span className="date-label">{label}</span>
                <div style={{ marginTop: 4 }}>
                  {names.length > 0 ? names.map((n) => <span key={n} className="chip">{n}</span>) : <span className="meta">未记录</span>}
                </div>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}
