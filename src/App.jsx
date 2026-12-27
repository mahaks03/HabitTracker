import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Login } from './pages/Login'
import { Today } from './pages/Today'
import { Habits } from './pages/Habits'
import { HabitForm } from './pages/HabitForm'
import { HabitDetails } from './pages/HabitDetails'
import { Stats } from './pages/Stats'
import { Settings } from './pages/Settings'

export default function App() {
  useEffect(() => { document.documentElement.dataset.theme = localStorage.getItem('habitflow-theme') || 'light' }, [])
  return <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route element={<AppLayout/>}>
        <Route index element={<Today/>}/>
        <Route path="/habits" element={<Habits/>}/>
        <Route path="/habits/new" element={<HabitForm/>}/>
        <Route path="/habits/:id" element={<HabitDetails/>}/>
        <Route path="/habits/:id/edit" element={<HabitForm/>}/>
        <Route path="/stats" element={<Stats/>}/>
        <Route path="/settings" element={<Settings/>}/>
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}