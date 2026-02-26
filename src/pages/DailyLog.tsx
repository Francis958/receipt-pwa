import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  getDailyLogs,
  todayStr,
  addRecipeToDate,
  removeRecipeFromDate,
  addCustomDishToDate,
  removeCustomDishFromDate
} from '../data/dailyLogs'
import { getRecipeById, getRecipes } from '../data/recipes'

function formatDateLabel(dateStr: string): string {
  const today = todayStr()
  if (dateStr === today) return '今天'
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  if (dateStr === yesterday.toISOString().slice(0, 10)) return '昨天'
  return `${dateStr.slice(5)}`
}

export default function DailyLog() {
  const location = useLocation()
  const [pickingDate, setPickingDate] = useState<string | null>(null)
  const [customInput, setCustomInput] = useState('')
  const [, setRefreshKey] = useState(0)

  useEffect(() => {
    const openDate = (location.state as { openDate?: string } | null)?.openDate
    if (openDate) setPickingDate(openDate)
  }, [location.state])

  const logs = getDailyLogs()
  const today = todayStr()
  const currentLog = pickingDate ? logs.find((l) => l.date === pickingDate) : null
  const currentRecipes = (currentLog?.recipeIds || []).map((id) => getRecipeById(id)).filter(Boolean)
  const customDishes = currentLog?.customDishes ?? []
  const allRecipes = getRecipes()

  const addToDate = (date: string, recipeId: string) => {
    addRecipeToDate(date, recipeId)
    setRefreshKey((k) => k + 1)
  }

  const removeFromDate = (date: string, recipeId: string) => {
    removeRecipeFromDate(date, recipeId)
    setRefreshKey((k) => k + 1)
  }

  const addCustom = (date: string) => {
    if (!customInput.trim()) return
    addCustomDishToDate(date, customInput.trim())
    setCustomInput('')
    setRefreshKey((k) => k + 1)
  }

  const removeCustom = (date: string, name: string) => {
    removeCustomDishFromDate(date, name)
    setRefreshKey((k) => k + 1)
  }

  const handleBack = () => setPickingDate(null)

  return (
    <>
      <h1 className="page-title">每日记录</h1>

      {!pickingDate ? (
        <>
          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>选择日期</h3>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>点击下面某一天查看/编辑当天做的菜</p>
          </div>
          <div className="recipe-list">
            {logs.length === 0 ? (
              <p className="empty-state">还没有记录，点击下方「记录今天」记一笔</p>
            ) : (
              logs.map((log) => {
                const names = [
                  ...(log.recipeIds.map((id) => getRecipeById(id)).filter(Boolean).map((r) => r!.name) ?? []),
                  ...(log.customDishes ?? [])
                ]
                return (
                  <button
                    key={log.date}
                    type="button"
                    className="card card-clickable"
                    onClick={() => setPickingDate(log.date)}
                  >
                    <span className="date-label">{formatDateLabel(log.date)} {log.date}</span>
                    <div style={{ marginTop: 6 }}>
                      {names.length > 0 ? names.map((n) => <span key={n} className="chip">{n}</span>) : <span className="meta">暂无</span>}
                    </div>
                  </button>
                )
              })
            )}
          </div>
          <button type="button" className="btn-primary" onClick={() => setPickingDate(today)}>
            记录今天
          </button>
        </>
      ) : (
        <>
          <div className="day-header">
            <button type="button" className="btn-back" onClick={handleBack}>
              ← 返回
            </button>
            <span className="day-title">{pickingDate === today ? '今天' : pickingDate}</span>
          </div>

          <section className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>当天做的菜</h3>
            {currentRecipes.length === 0 && customDishes.length === 0 ? (
              <p className="empty-state" style={{ padding: 12, margin: 0 }}>还没添加，从下面选择或输入菜名</p>
            ) : (
              <ul className="day-dish-list">
                {currentRecipes.map((r) => (
                  <li key={r!.id}>
                    <Link to={`/recipe/${r!.id}`}>{r!.name}</Link>
                    <button type="button" className="btn-remove" onClick={() => removeFromDate(pickingDate, r!.id)}>移除</button>
                  </li>
                ))}
                {customDishes.map((name) => (
                  <li key={name}>
                    <span>{name}</span>
                    <button type="button" className="btn-remove" onClick={() => removeCustom(pickingDate, name)}>移除</button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>输入菜名（没有配方也可以记）</h3>
            <div className="custom-add-row">
              <input
                type="text"
                className="search-input"
                placeholder="例如：红烧肉、炒青菜"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCustom(pickingDate)}
              />
              <button type="button" className="btn-add" onClick={() => addCustom(pickingDate)}>添加</button>
            </div>
          </section>

          <section className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>从配方库选择</h3>
            <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--text-muted)' }}>点击菜名添加到当天</p>
            <div className="recipe-list">
              {allRecipes
                .filter((r) => !currentLog?.recipeIds.includes(r.id))
                .map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="recipe-item"
                    onClick={() => addToDate(pickingDate, r.id)}
                  >
                    <h3 style={{ margin: 0 }}>{r.name}</h3>
                    <span className="meta">点击添加</span>
                  </button>
                ))}
            </div>
            {allRecipes.filter((r) => !currentLog?.recipeIds.includes(r.id)).length === 0 && (
              <p className="empty-state" style={{ padding: 8 }}>已全部添加，可去「我的配方」新增更多</p>
            )}
          </section>
        </>
      )}
    </>
  )
}
