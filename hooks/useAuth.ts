import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

export const useAuth = (redirectTo = '/landing') => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [userEmail, setUserEmail] = useState('')
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem('isLoggedIn')
      const email = localStorage.getItem('userEmail')
      
      if (!loggedIn && redirectTo) {
        router.push(redirectTo)
        return
      }
      
      setIsLoggedIn(!!loggedIn)
      setUserEmail(email || '')
      setIsLoading(false)
    }
    
    // Small delay to ensure localStorage is available
    setTimeout(checkAuth, 100)
  }, [router, redirectTo])

  const logout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userData')
    setIsLoggedIn(false)
    router.push('/landing')
  }

  return { isLoggedIn, isLoading, userEmail, logout }
}