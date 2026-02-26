import { useState } from 'react'
import { Link } from 'react-router-dom'
import { searchRecipes } from '../data/recipes'

export default function Search() {
  const [keyword, setKeyword] = useState('')
  const list = searchRecipes(keyword)

  return (
    <>
      <h1 className="page-title">搜索配方</h1>
      <input
        type="search"
        className="search-input"
        placeholder="输入菜名搜索..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        autoFocus
      />
      <div className="recipe-list">
        {list.length === 0 ? (
          <p className="empty-state">{keyword.trim() ? '没有找到相关配方' : '输入菜名试试，或去「我的配方」添加'}</p>
        ) : (
          list.map((r) => (
            <Link key={r.id} to={`/recipe/${r.id}`} className="recipe-item">
              <h3>{r.name}</h3>
              {r.category && <span className="meta">{r.category}</span>}
            </Link>
          ))
        )}
      </div>
    </>
  )
}
