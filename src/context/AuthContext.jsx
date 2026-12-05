import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)

  // pulihkan sesi dari cookie saat halaman dibuka
  useEffect(() => {
    api.get('/auth/me')
      .then(({ role, user }) => setUser({ ...user, role }))
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  const login = async (role, email, password) => {
    const data = await api.post(`/${role}/login`, { email, password })
    setUser(data.user)
    return data
  }

  const logout = async () => {
    await api.delete('/auth/logout')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, checking, login, logout }}>{children}</AuthContext.Provider>
}
