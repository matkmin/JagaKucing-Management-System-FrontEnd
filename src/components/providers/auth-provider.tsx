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

        if (response.status === 401) {
          // Only logout if explicitly unauthorized
          throw new Error("Session expired")
        }
        
        // For other errors (e.g. 429 Rate Limit, 500 Server Error), 
        // we keep the session active to prevent annoyance.
        // We only strictly validate 200 OK if critical.

      } catch (error) {
        // Only clear session if it was an explicit auth error
        if (error instanceof Error && error.message === "Session expired") {
          localStorage.removeItem("token")
          localStorage.removeItem("user")
          localStorage.removeItem("login_time")
          router.push("/login")
        }
        // Network errors or server errors -> Do nothing, let the user stay logged in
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
