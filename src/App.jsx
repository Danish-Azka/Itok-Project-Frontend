import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import RequireRole from './components/common/RequireRole'
import Home from './pages/Home'
import Hairstylists from './pages/Hairstylists'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import StylistDashboard from './pages/StylistDashboard'
import { useEffect } from 'react'

export default function App() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  // halaman auth & dashboard punya layout sendiri (tanpa navbar/footer situs)
  const bare = ['/login', '/register', '/admin', '/stylist'].includes(location.pathname)
  return (
    <div className="min-h-screen bg-ink text-white">
      {!bare && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hairstylists" element={<Hairstylists />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
        <Route path="/stylist" element={<RequireRole role="capster"><StylistDashboard /></RequireRole>} />
        <Route path="*" element={<Home />} />
      </Routes>
      {!bare && <Footer />}
    </div>
  )
}
