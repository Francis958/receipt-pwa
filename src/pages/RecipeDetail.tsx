import { useParams, Link, useNavigate } from 'react-router-dom'
import { getRecipeById } from '../data/recipes'
import { addRecipeToDate, todayStr } from '../data/dailyLogs'

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const recipe = id ? getRecipeById(id) : undefined

  if (!recipe) {
    return (
      <div>
        <p className="empty-state">配方不存在</p>
        <Link to="/search">返回搜索</Link>
      </div>
    )
  }

  const markAsToday = () => {
    addRecipeToDate(todayStr(), recipe.id)
    navigate('/log')
  }

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <Link to="/search" style={{ fontSize: 14, color: 'var(--text-muted)' }}>← 返回搜索</Link>
      </div>
      <h1 className="page-title" style={{ marginBottom: 8 }}>{recipe.name}</h1>
      {recipe.category && <p className="date-label">{recipe.category}</p>}

      <section className="card">
        <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>食材</h3>
        <ul className="ingredients-list">
          {recipe.ingredients.map((ing, i) => (
            <li key={i}>{ing.name} {ing.amount}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>步骤</h3>
        <ol className="steps-list">
          {recipe.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
        {recipe.note && <p style={{ margin: '12px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>小贴士：{recipe.note}</p>}
      </section>

      <button type="button" className="btn-primary" onClick={markAsToday}>
        记到今天做的菜
      </button>

      <p style={{ textAlign: 'center', marginTop: 12 }}>
        <Link to={`/my/edit/${recipe.id}`} style={{ fontSize: 14 }}>编辑此配方</Link>
      </p>
    </>
  )
}
