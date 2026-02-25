'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface User {
  id: string
  email: string
  name: string
  role: 'student' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    // Mock authentication
    let userData: User | null = null

    if (email === 'sarah.johnson@school.edu' && password === 'student123') {
      userData = {
        id: '1',
        email: 'sarah.johnson@school.edu',
        name: 'Sarah Johnson',
        role: 'student',
      }
    } else if (email === 'admin@school.edu' && password === 'admin123') {
      userData = {
        id: 'admin-1',
        email: 'admin@school.edu',
        name: 'Admin User',
        role: 'admin',
      }
    } else {
      throw new Error('Invalid credentials')
    }

    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
