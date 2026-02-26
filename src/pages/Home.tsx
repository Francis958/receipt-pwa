import { Link } from 'react-router-dom'
import { getLogByDate, todayStr } from '../data/dailyLogs'
import { getRecipeById } from '../data/recipes'
import {
  getDateRangeDaysAgo,
  getStatsForRange,
  getLearnedCountForRange,
  getActivityForGrid
} from '../data/stats'
import ContributionGrid from '../components/ContributionGrid'

export default function Home() {
  const today = todayStr()
  const log = getLogByDate(today)
  const recipes = (log?.recipeIds || []).map((id) => getRecipeById(id)).filter(Boolean)
  const customDishes = log?.customDishes ?? []
  const hasAny = recipes.length > 0 || customDishes.length > 0

  const [weekStart, weekEnd] = getDateRangeDaysAgo(7)
  const [monthStart, monthEnd] = getDateRangeDaysAgo(30)
  const [sixMonthStart, sixMonthEnd] = getDateRangeDaysAgo(180)

  const weekStats = getStatsForRange(weekStart, weekEnd)
  const weekLearned = getLearnedCountForRange(weekStart, weekEnd)
  const monthStats = getStatsForRange(monthStart, monthEnd)
  const monthLearned = getLearnedCountForRange(monthStart, monthEnd)
  const sixMonthStats = getStatsForRange(sixMonthStart, sixMonthEnd)
  const sixMonthLearned = getLearnedCountForRange(sixMonthStart, sixMonthEnd)

  const sixMonthActivity = getActivityForGrid(180)

  return (
    <>
      <h1 className="page-title">我的食谱</h1>

      {/* 今天 */}
      <section className="card">
        <h2 style={{ margin: '0 0 8px', fontSize: 16 }}>今天做的菜</h2>
        <p className="date-label">{today}</p>
        {hasAny ? (
          <ul style={{ margin: 0, paddingLeft: '1.2em' }}>
            {recipes.map((r) => (
              <li key={r!.id}>
                <Link to={`/recipe/${r!.id}`}>{r!.name}</Link>
              </li>
            ))}
            {customDishes.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ) : (
          <p className="empty-state" style={{ margin: 0, padding: '8px 0' }}>还没记录，去记一笔吧</p>
        )}
        <Link to="/log" style={{ display: 'inline-block', marginTop: 10, color: 'var(--primary)', fontSize: 14 }}>
          {hasAny ? '编辑今日记录' : '记录今天做的菜 →'}
        </Link>
      </section>

      {/* 过去一周 / 一个月 / 六个月 统计 */}
      <section className="card">
        <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>📊 做菜统计</h2>
        <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-muted)' }}>像 GitHub 贡献一样，看看你做了多少、新学了多少</p>

        <div className="stats-card">
          <div>
            <div className="stats-main">{weekStats.totalDishes} 道</div>
            <div className="stats-sub">过去 7 天做的菜</div>
          </div>
          <div className="stats-meta">
            新学会 {weekLearned} 道
          </div>
        </div>
        <div className="stats-card">
          <div>
            <div className="stats-main">{monthStats.totalDishes} 道</div>
            <div className="stats-sub">过去 30 天做的菜</div>
          </div>
          <div className="stats-meta">
            新学会 {monthLearned} 道
          </div>
        </div>
        <div className="stats-card">
          <div>
            <div className="stats-main">{sixMonthStats.totalDishes} 道</div>
            <div className="stats-sub">过去 6 个月做的菜</div>
          </div>
          <div className="stats-meta">
            新学会 {sixMonthLearned} 道
          </div>
        </div>
      </section>

      {/* 贡献图：过去 6 个月 */}
      <section className="card">
        <h2 style={{ margin: '0 0 4px', fontSize: 16 }}>📅 过去 6 个月</h2>
        <p className="date-label" style={{ marginBottom: 0 }}>每天做的菜数，颜色越深越多</p>
        <ContributionGrid activities={sixMonthActivity} />
      </section>

      <Link to="/search" className="btn-primary" style={{ textAlign: 'center', marginTop: 8 }}>
        按菜名搜索配方
      </Link>

      <section className="card" style={{ marginTop: 16 }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 16 }}>本周</h2>
        <Link to="/week" style={{ color: 'var(--primary)', fontSize: 14 }}>本周新学会的菜 · 本周做过的菜 →</Link>
      </section>

      <section className="card" style={{ marginTop: 12 }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 16 }}>最近记录</h2>
        <Link to="/log" style={{ color: 'var(--primary)', fontSize: 14 }}>查看全部每日记录 →</Link>
      </section>
    </>
  )
}
