import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../utils/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    api.get('/scores/me')
      .then(() => {
        const stored = localStorage.getItem('user')
        if (stored) setUser(JSON.parse(stored))
      })
      .catch(() => {
        logout()
      })
      .finally(() => setLoading(false))
  }, [])

  function saveAuth(tokenVal, userObj) {
    localStorage.setItem('token', tokenVal)
    localStorage.setItem('user', JSON.stringify(userObj))
    setToken(tokenVal)
    setUser(userObj)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  async function login(email, password) {
    const data = await api.post('/auth/login', { email, password })
    saveAuth(data.token, data.user)
    return data
  }

  async function register(username, email, password) {
    const data = await api.post('/auth/register', { username, email, password })
    saveAuth(data.token, data.user)
    return data
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isLoggedIn: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
