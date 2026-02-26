import { Link } from 'react-router-dom'
import { getRecipes } from '../data/recipes'

export default function MyRecipes() {
  const list = getRecipes()

  return (
    <>
      <h1 className="page-title">我的配方</h1>
      <p style={{ margin: '-8px 0 16px', fontSize: 14, color: 'var(--text-muted)' }}>
        自己添加的配方会出现在搜索里
      </p>
      <Link to="/my/new" className="btn-primary" style={{ textAlign: 'center', marginBottom: 16 }}>
        新增配方
      </Link>
      <div className="recipe-list">
        {list.length === 0 ? (
          <p className="empty-state">还没有配方，点击上方添加</p>
        ) : (
          list.map((r) => (
            <div key={r.id} className="recipe-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link to={`/recipe/${r.id}`} style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{r.name}</h3>
                {r.category && <span className="meta">{r.category}</span>}
              </Link>
              <Link to={`/my/edit/${r.id}`} style={{ fontSize: 14, color: 'var(--primary)', marginLeft: 8 }}>编辑</Link>
            </div>
          ))
        )}
      </div>
    </>
  )
}
