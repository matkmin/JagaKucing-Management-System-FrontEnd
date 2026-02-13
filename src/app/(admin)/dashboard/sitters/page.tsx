"use client"

import * as React from "react"
import {
  CheckCircle2,
  MapPin,
  MoreHorizontal,
  Search,
  Star,
  UserCheck,
  XCircle,
} from "lucide-react"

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
import { CountUp } from "@/components/ui/count-up"

// Mock data for sitters
const sitters = [
  {
    id: "ST-001",
    name: "Mike Wilson",
    email: "mike.w@jagakucing.com",
    image: "https://i.pravatar.cc/150?u=mike",
    location: "Jakarta Selatan",
    rating: 4.9,
    reviews: 124,
    status: "active",
    completedJobs: 156,
    joinedDate: "2023-01-15",
  },
  {
    id: "ST-002",
    name: "Emma Davis",
    email: "emma.d@jagakucing.com",
    image: "https://i.pravatar.cc/150?u=emma",
    location: "Jakarta Barat",
    rating: 4.8,
    reviews: 89,
    status: "active",
    completedJobs: 98,
    joinedDate: "2023-03-20",
  },
  {
    id: "ST-003",
    name: "James Lee",
    email: "james.l@jagakucing.com",
    image: "https://i.pravatar.cc/150?u=james",
    location: "Tangerang",
    rating: 4.5,
    reviews: 42,
    status: "inactive",
    completedJobs: 45,
    joinedDate: "2023-06-10",
  },
  {
    id: "ST-004",
    name: "Sophie Martin",
    email: "sophie.m@jagakucing.com",
    image: "https://i.pravatar.cc/150?u=sophie",
    location: "Jakarta Utara",
    rating: 5.0,
    reviews: 12,
    status: "pending",
    completedJobs: 0,
    joinedDate: "2024-02-28",
  },
  {
    id: "ST-005",
    name: "Alex Johnson",
    email: "alex.j@jagakucing.com",
    image: "https://i.pravatar.cc/150?u=alex",
    location: "Depok",
    rating: 4.7,
    reviews: 215,
    status: "active",
    completedJobs: 230,
    joinedDate: "2022-11-05",
  },
]

export default function SittersPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredSitters = sitters.filter(
    (sitter) =>
      sitter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sitter.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sitter.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Active</Badge>
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
      case "pending":
        return <Badge className="bg-amber-500 hover:bg-amber-600">Pending Approval</Badge>
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Sitters</h2>
          <p className="text-muted-foreground">
            Manage your cat sitters and view their performance.
          </p>
        </div>
        <Button>Add New Sitter</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sitters</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={48} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">+4 new this month</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sitters</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={35} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Currently available</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={4.8} decimals={1} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Based on 1.2k reviews</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-400 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={5} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Requires verification</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between space-x-2">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sitters..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline">Filter</Button>
        </div>
      </div>

      <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-500">
        <CardHeader>
          <CardTitle>All Sitters</CardTitle>
          <CardDescription>
            A directory of all registered cat sitters on the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sitter</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Completed Jobs</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSitters.map((sitter) => (
                <TableRow key={sitter.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={sitter.image} alt={sitter.name} />
                        <AvatarFallback>{sitter.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{sitter.name}</span>
                        <span className="text-xs text-muted-foreground">{sitter.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {sitter.location}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(sitter.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="font-medium">{sitter.rating}</span>
                      <span className="text-xs text-muted-foreground">({sitter.reviews})</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">{sitter.completedJobs}</TableCell>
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
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>View Schedule</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Suspend Account</DropdownMenuItem>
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
