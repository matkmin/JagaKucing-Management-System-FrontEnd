"use client"

import { usePathname } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"

export function DashboardBreadcrumb() {
  const pathname = usePathname()
  
  const getPageTitle = (path: string) => {
    if (path.includes("/dashboard/bookings")) return "Bookings"
    if (path.includes("/dashboard/sitters")) return "Sitters"
    if (path.includes("/dashboard/cats")) return "Cats"
    if (path.includes("/dashboard/reviews")) return "Reviews"
    if (path.includes("/dashboard/finance")) return "Finance"
    if (path.includes("/dashboard/reports")) return "Reports"
    if (path.includes("/dashboard/settings")) return "Settings"
    if (path.includes("/users")) return "Users"
    if (path.includes("/dashboard")) return "Dashboard"
    return "Dashboard"
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbPage>{getPageTitle(pathname)}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
