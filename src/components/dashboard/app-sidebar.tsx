"use client"

import Link from "next/link"
import * as React from "react"
import {
  BookOpen,
  Bot,
  Calendar,
  Cat,
  Command,
  CreditCard,
  FileText,
  Frame,
  LifeBuoy,
  Map,
  PieChart,
  Send,
  Settings2,
  SquareTerminal,
  Star,
  UserCheck,
} from "lucide-react"

import { NavMain } from "@/components/dashboard/nav-main"
import { NavManagement } from "@/components/dashboard/nav-management"
import { NavUser } from "@/components/dashboard/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Admin",
    email: "admin@jagakucing.com",
    avatar: "https://github.com/shadcn.png",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: SquareTerminal,
      isActive: true,
    },
    {
      title: "Bookings",
      url: "/dashboard/bookings",
      icon: Calendar,
    },
    {
      title: "Sitters",
      url: "/dashboard/sitters",
      icon: UserCheck,
    },
    {
      title: "Users",
      url: "/users",
      icon: Bot,
    },
    {
      title: "Cats",
      url: "/dashboard/cats",
      icon: Cat,
    },
  ],
  management: [
    {
      name: "Reviews",
      url: "/dashboard/reviews",
      icon: Star,
    },
    {
      name: "Finance",
      url: "/dashboard/finance",
      icon: CreditCard,
    },
    {
      name: "Reports",
      url: "/dashboard/reports",
      icon: FileText,
    },
    {
      name: "Settings",
      url: "/dashboard/settings",
      icon: Settings2,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">JagaKucing</span>
                  <span className="truncate text-xs">Admin Panel</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavManagement items={data.management} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
