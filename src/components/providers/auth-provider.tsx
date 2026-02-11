"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isValidating, setIsValidating] = useState(true)

  useEffect(() => {
    const validateSession = async () => {
      const token = localStorage.getItem("token")
      const loginTime = localStorage.getItem("login_time")
      
      // 1. Check if token exists
      if (!token) {
        if (pathname !== "/login") {
          router.push("/login")
        }
        setIsValidating(false)
        return
      }

      // 2. Check client-side expiration (e.g., 24 hours)
      // 24 hours * 60 mins * 60 secs * 1000 ms
      const SESSION_LIFETIME = 24 * 60 * 60 * 1000 
      
      if (loginTime && Date.now() - parseInt(loginTime) > SESSION_LIFETIME) {
        localStorage.clear()
        router.push("/login")
        return
      }

      // 3. Verify with Backend API
      try {
        const response = await fetch("http://localhost:8010/api/user", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        })

        if (!response.ok) {
          // Token is invalid or expired on backend
          throw new Error("Session expired")
        }

        // Optional: Update user data in localStorage if needed
        // const userData = await response.json()
        // localStorage.setItem("user", JSON.stringify(userData))

      } catch (error) {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        localStorage.removeItem("login_time")
        router.push("/login")
      } finally {
        setIsValidating(false)
      }
    }

    validateSession()
  }, [pathname, router])

  // Show nothing while validating initial session to prevent flashing
  if (isValidating) {
    return null 
  }

  return <>{children}</>
}
