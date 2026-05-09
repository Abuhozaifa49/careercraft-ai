import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

const readJSON = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null')
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readJSON('careercraft_user'))
  const [token, setToken] = useState(() => localStorage.getItem('careercraft_token'))
  const [theme, setTheme] = useState(() => localStorage.getItem('careercraft_theme') || 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('careercraft_theme', theme)
  }, [theme])

  const login = ({ user: nextUser, token: nextToken }) => {
    setUser(nextUser)
    setToken(nextToken)
    localStorage.setItem('careercraft_user', JSON.stringify(nextUser))
    localStorage.setItem('careercraft_token', nextToken)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('careercraft_user')
    localStorage.removeItem('careercraft_token')
  }

  const value = useMemo(
    () => ({
      user,
      token,
      theme,
      login,
      logout,
      toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [user, token, theme],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
