import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import RecipeDetail from './pages/RecipeDetail'
import DailyLog from './pages/DailyLog'
import MyRecipes from './pages/MyRecipes'
import RecipeForm from './pages/RecipeForm'
import Week from './pages/Week'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="week" element={<Week />} />
        <Route path="recipe/:id" element={<RecipeDetail />} />
        <Route path="log" element={<DailyLog />} />
        <Route path="my" element={<MyRecipes />} />
        <Route path="my/new" element={<RecipeForm />} />
        <Route path="my/edit/:id" element={<RecipeForm />} />
      </Route>
    </Routes>
  )
}
