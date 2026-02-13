"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { CountUp } from "@/components/ui/count-up"
import { 
  Users, 
  CalendarCheck, 
  DollarSign, 
  TrendingUp,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [greeting, setGreeting] = useState("")

  useEffect(() => {
    // Check for token
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    // Load user data
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Set greeting based on time
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good morning")
    else if (hour < 18) setGreeting("Good afternoon")
    else setGreeting("Good evening")
  }, [router])

  if (!user) {
    return null
  }

  const stats = [
    {
      title: "Total Users",
      value: 1284,
      change: "+12.3%",
      icon: Users,
      trend: "up",
    },
    {
      title: "Active Bookings",
      value: 24,
      change: "+8.1%",
      icon: CalendarCheck,
      trend: "up",
    },
    {
      title: "Revenue",
      value: 4500,
      prefix: "RM ",
      change: "+23.5%",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Conversion",
      value: 15.2,
      suffix: "%",
      decimals: 1,
      change: "+5.4%",
      icon: TrendingUp,
      trend: "up",
    }
  ]

  const recentActivities = [
    { id: 1, user: "Ahmad Bakar", action: "Booked a cat sitting", time: "5m ago", avatar: "AB" },
    { id: 2, user: "Siti Aminah", action: "Extended booking", time: "15m ago", avatar: "SA" },
    { id: 3, user: "Wong Wei", action: "New user registered", time: "32m ago", avatar: "WW" },
    { id: 4, user: "Nurul Huda", action: "Completed booking", time: "1h ago", avatar: "NH" },
    { id: 5, user: "Arul Kumaran", action: "Left a review", time: "2h ago", avatar: "AK" },
    { id: 6, user: "Lee Chong", action: "Inquired about services", time: "3h ago", avatar: "LC" },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          {greeting}, {user?.name || "Admin"}
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening with JagaKucing today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: `${index * 100}ms` }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <CountUp 
                  end={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix} 
                  decimals={stat.decimals}
                  delay={index * 100 + 300}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-emerald-500 font-medium">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Revenue Chart */}
        <Card className="col-span-4 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-500 fill-mode-both">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>
              Monthly revenue performance for the current year.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <RevenueChart />
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="col-span-3 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-700 fill-mode-both">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest actions from your users and bookings.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback>{activity.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>
                  <div className="ml-auto font-medium text-xs text-muted-foreground">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6">
              View All Activity
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}