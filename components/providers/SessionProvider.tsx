'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

interface SessionContextType {
  sessionId: string | null
  userId: string | null
  isLoading: boolean
}

const SessionContext = createContext<SessionContextType>({
  sessionId: null,
  userId: null,
  isLoading: true,
})

export function useSession() {
  return useContext(SessionContext)
}

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    // Get or create session
    let storedSessionId = localStorage.getItem('sessionId')
    
    if (!storedSessionId) {
      storedSessionId = uuidv4()
      localStorage.setItem('sessionId', storedSessionId)
    }
    
    setSessionId(storedSessionId)
    
    // Initialize or get user
    initializeUser(storedSessionId)
  }, [])
  
  async function initializeUser(sessionId: string) {
    try {
      const response = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setUserId(data.userId)
      }
    } catch (error) {
      console.error('Failed to initialize session:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <SessionContext.Provider value={{ sessionId, userId, isLoading }}>
      {children}
    </SessionContext.Provider>
  )
}