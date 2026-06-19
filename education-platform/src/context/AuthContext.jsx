import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('edu_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = (email, password) => {
    const mockUser = {
      id: 1,
      email,
      name: '张小明',
      avatar: 'ZXM',
      grade: '高一',
      school: '华南师范大学附中',
      subjects: ['math', 'physics', 'chemistry'],
      joinDate: '2024-06-01',
      ...userStats
    }

    setUser(mockUser)
    localStorage.setItem('edu_user', JSON.stringify(mockUser))
    return { success: true }
  }

  const register = (data) => {
    const newUser = {
      id: Date.now(),
      email: data.email,
      name: data.name,
      avatar: data.name.slice(0, 2).split('').map(c => c.charCodeAt(0) % 26 + 65).map(c => String.fromCharCode(c)).join(''),
      grade: data.grade,
      school: '',
      subjects: [],
      joinDate: new Date().toISOString().split('T')[0],
      ...userStats
    }

    setUser(newUser)
    localStorage.setItem('edu_user', JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('edu_user')
  }

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('edu_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

const userStats = {
  totalLearningHours: 127.5,
  weeklyGoal: 15,
  weeklyProgress: 11.3,
  coursesCompleted: 89,
  totalCourses: 156,
  streak: 7,
  rank: 1568,
  totalUsers: 52340,
  points: 7840,
  level: 12
}
