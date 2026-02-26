import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import type { Ingredient } from '../types'
import { getRecipeById, addRecipe, updateRecipe } from '../data/recipes'

const emptyIngredient = (): Ingredient => ({ name: '', amount: '' })

export default function RecipeForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = id && id !== 'new'
  const existing = isEdit && id ? getRecipeById(id) : null

  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [ingredients, setIngredients] = useState<Ingredient[]>([emptyIngredient()])
  const [steps, setSteps] = useState([''])
  const [note, setNote] = useState('')

  useEffect(() => {
    if (existing) {
      setName(existing.name)
      setCategory(existing.category || '')
      setIngredients(
        existing.ingredients.length > 0
          ? existing.ingredients
          : [emptyIngredient()]
      )
      setSteps(existing.steps.length > 0 ? existing.steps : [''])
      setNote(existing.note || '')
    }
  }, [existing])

  const addIngredient = () => setIngredients((prev) => [...prev, emptyIngredient()])
  const updateIngredient = (i: number, field: 'name' | 'amount', value: string) => {
    setIngredients((prev) => {
      const next = [...prev]
      next[i] = { ...next[i], [field]: value }
      return next
    })
  }
  const removeIngredient = (i: number) => {
    if (ingredients.length <= 1) return
    setIngredients((prev) => prev.filter((_, idx) => idx !== i))
  }

  const addStep = () => setSteps((prev) => [...prev, ''])
  const updateStep = (i: number, value: string) => {
    setSteps((prev) => {
      const next = [...prev]
      next[i] = value
      return next
    })
  }
  const removeStep = (i: number) => {
    if (steps.length <= 1) return
    setSteps((prev) => prev.filter((_, idx) => idx !== i))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ingList = ingredients.filter((i) => i.name.trim())
    const stepList = steps.filter((s) => s.trim())
    if (!name.trim()) return
    if (isEdit && id) {
      updateRecipe(id, {
        name: name.trim(),
        category: category.trim() || undefined,
        ingredients: ingList.length ? ingList : [{ name: '', amount: '' }],
        steps: stepList.length ? stepList : [''],
        note: note.trim() || undefined
      })
    } else {
      addRecipe({
        name: name.trim(),
        category: category.trim() || undefined,
        ingredients: ingList.length ? ingList : [{ name: '', amount: '' }],
        steps: stepList.length ? stepList : [''],
        note: note.trim() || undefined
      })
    }
    navigate('/my')
  }

  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <Link to="/my" style={{ fontSize: 14, color: 'var(--text-muted)' }}>← 返回我的配方</Link>
      </div>
      <h1 className="page-title">{isEdit ? '编辑配方' : '新增配方'}</h1>

      <form onSubmit={handleSubmit}>
        <div className="card">
          <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>菜名 *</label>
          <input
            type="text"
            className="search-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：番茄炒蛋"
            required
          />
          <label style={{ display: 'block', marginBottom: 8, marginTop: 12, fontSize: 14 }}>分类（选填）</label>
          <input
            type="text"
            className="search-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="例如：家常菜、汤"
          />
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <label style={{ fontSize: 14 }}>食材</label>
            <button type="button" onClick={addIngredient} style={{ fontSize: 13, color: 'var(--primary)' }}>+ 添加</button>
          </div>
          {ingredients.map((ing, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input
                type="text"
                className="search-input"
                style={{ flex: 1 }}
                value={ing.name}
                onChange={(e) => updateIngredient(i, 'name', e.target.value)}
                placeholder="名称"
              />
              <input
                type="text"
                className="search-input"
                style={{ width: 80 }}
                value={ing.amount}
                onChange={(e) => updateIngredient(i, 'amount', e.target.value)}
                placeholder="用量"
              />
              <button type="button" onClick={() => removeIngredient(i)} style={{ color: 'var(--text-muted)' }}>删</button>
            </div>
          ))}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <label style={{ fontSize: 14 }}>步骤</label>
            <button type="button" onClick={addStep} style={{ fontSize: 13, color: 'var(--primary)' }}>+ 添加</button>
          </div>
          {steps.map((step, i) => (
            <div key={i} style={{ marginBottom: 8 }}>
              <textarea
                className="search-input"
                rows={2}
                value={step}
                onChange={(e) => updateStep(i, e.target.value)}
                placeholder={`步骤 ${i + 1}`}
              />
              <button type="button" onClick={() => removeStep(i)} style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>删除此步</button>
            </div>
          ))}
        </div>

        <div className="card">
          <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>小贴士（选填）</label>
          <textarea
            className="search-input"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="可选"
          />
        </div>

        <button type="submit" className="btn-primary">保存</button>
      </form>
    </>
  )
}
