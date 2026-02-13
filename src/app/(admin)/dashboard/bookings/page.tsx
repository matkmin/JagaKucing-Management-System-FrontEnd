"use client"

import * as React from "react"
import {
  Calendar,
  CheckCircle2,
  Clock,
  MoreHorizontal,
  Search,
  XCircle,
} from "lucide-react"

import { CountUp } from "@/components/ui/count-up"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock data for bookings
const bookings = [
  {
    id: "BK-001",
    user: {
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      image: "https://i.pravatar.cc/150?u=sarah",
    },
    sitter: {
      name: "Mike Wilson",
      image: "https://i.pravatar.cc/150?u=mike",
    },
    cat: "Luna (Persian)",
    startDate: "2024-03-10",
    endDate: "2024-03-12",
    status: "completed",
    amount: 150.00,
  },
  {
    id: "BK-002",
    user: {
      name: "David Chen",
      email: "david.c@example.com",
      image: "https://i.pravatar.cc/150?u=david",
    },
    sitter: {
      name: "Emma Davis",
      image: "https://i.pravatar.cc/150?u=emma",
    },
    cat: "Oliver (Siamese)",
    startDate: "2024-03-15",
    endDate: "2024-03-16",
    status: "confirmed",
    amount: 85.00,
  },
  {
    id: "BK-003",
    user: {
      name: "Jessica Brown",
      email: "jess.b@example.com",
      image: "https://i.pravatar.cc/150?u=jessica",
    },
    sitter: {
      name: "Pending Assignment",
      image: null,
    },
    cat: "Milo (Tabby)",
    startDate: "2024-03-20",
    endDate: "2024-03-25",
    status: "pending",
    amount: 320.00,
  },
  {
    id: "BK-004",
    user: {
      name: "Robert Taylor",
      email: "robert.t@example.com",
      image: "https://i.pravatar.cc/150?u=robert",
    },
    sitter: {
      name: "Mike Wilson",
      image: "https://i.pravatar.cc/150?u=mike",
    },
    cat: "Bella & Max",
    startDate: "2024-03-18",
    endDate: "2024-03-19",
    status: "cancelled",
    amount: 120.00,
  },
  {
    id: "BK-005",
    user: {
      name: "Emily White",
      email: "emily.w@example.com",
      image: "https://i.pravatar.cc/150?u=emily",
    },
    sitter: {
      name: "Emma Davis",
      image: "https://i.pravatar.cc/150?u=emma",
    },
    cat: "Simba (Maine Coon)",
    startDate: "2024-03-22",
    endDate: "2024-03-24",
    status: "confirmed",
    amount: 210.00,
  },
]

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.cat.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Completed</Badge>
      case "confirmed":
        return <Badge className="bg-blue-500 hover:bg-blue-600">Confirmed</Badge>
      case "pending":
        return <Badge className="bg-amber-500 hover:bg-amber-600">Pending</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Bookings</h2>
          <p className="text-muted-foreground">
            Monitor and manage cat sitting reservations.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={1248} delay={300} />
            </div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={32} delay={400} />
            </div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={145} delay={500} />
            </div>
            <p className="text-xs text-muted-foreground">Upcoming jobs</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-400 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={12} delay={600} />
            </div>
            <p className="text-xs text-muted-foreground">-4% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between space-x-2">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bookings..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline">Filter</Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">Export</Button>
        </div>
      </div>

      <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-500">
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>
            A list of recent bookings made via the mobile app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Client & Cat</TableHead>
                <TableHead>Sitter</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={booking.user.image} alt={booking.user.name} />
                        <AvatarFallback>{booking.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{booking.user.name}</span>
                        <span className="text-xs text-muted-foreground">{booking.cat}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {booking.sitter.image ? (
                        <>
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={booking.sitter.image} alt={booking.sitter.name} />
                            <AvatarFallback>{booking.sitter.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{booking.sitter.name}</span>
                        </>
                      ) : (
                        <span className="text-sm text-muted-foreground italic">Unassigned</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col text-sm">
                      <span>{booking.startDate}</span>
                      <span className="text-xs text-muted-foreground">to {booking.endDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(booking.status)}</TableCell>
                  <TableCell className="text-right font-medium">
                    ${booking.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>View Invoice</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Cancel Booking</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
