"use client"

import * as React from "react"
import {
  Cat,
  Filter,
  MoreHorizontal,
  Search,
  Syringe,
  Weight,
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

// Mock data for cats
const cats = [
  {
    id: "CT-001",
    name: "Luna",
    breed: "Persian",
    age: "3 years",
    weight: "4.2 kg",
    gender: "Female",
    color: "White",
    owner: {
      name: "Sarah Johnson",
      image: "https://i.pravatar.cc/150?u=sarah",
    },
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=150&h=150&auto=format&fit=crop",
    vaccinated: true,
    spayed: true,
    medicalNotes: "Allergic to chicken",
  },
  {
    id: "CT-002",
    name: "Oliver",
    breed: "Siamese",
    age: "2 years",
    weight: "3.8 kg",
    gender: "Male",
    color: "Cream/Brown",
    owner: {
      name: "David Chen",
      image: "https://i.pravatar.cc/150?u=david",
    },
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=150&h=150&auto=format&fit=crop",
    vaccinated: true,
    spayed: true,
    medicalNotes: "None",
  },
  {
    id: "CT-003",
    name: "Milo",
    breed: "Tabby",
    age: "5 years",
    weight: "5.1 kg",
    gender: "Male",
    color: "Orange",
    owner: {
      name: "Jessica Brown",
      image: "https://i.pravatar.cc/150?u=jessica",
    },
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=150&h=150&auto=format&fit=crop",
    vaccinated: false,
    spayed: true,
    medicalNotes: "Daily vitamins required",
  },
  {
    id: "CT-004",
    name: "Bella",
    breed: "British Shorthair",
    age: "1 year",
    weight: "3.5 kg",
    gender: "Female",
    color: "Grey",
    owner: {
      name: "Robert Taylor",
      image: "https://i.pravatar.cc/150?u=robert",
    },
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=150&h=150&auto=format&fit=crop",
    vaccinated: true,
    spayed: false,
    medicalNotes: "Sensitive stomach",
  },
  {
    id: "CT-005",
    name: "Simba",
    breed: "Maine Coon",
    age: "4 years",
    weight: "8.2 kg",
    gender: "Male",
    color: "Orange",
    owner: {
      name: "Emily White",
      image: "https://i.pravatar.cc/150?u=emily",
    },
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=150&h=150&auto=format&fit=crop",
    vaccinated: true,
    spayed: true,
    medicalNotes: "None",
  },
]

export default function CatsPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const filteredCats = cats.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.owner.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Cats</h2>
          <p className="text-muted-foreground">
            Database of all registered cats in the system.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cats</CardTitle>
            <Cat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={856} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">+32 new this month</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vaccinated</CardTitle>
            <Syringe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={720} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">84% vaccination rate</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Weight</CardTitle>
            <Weight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={4.5} suffix=" kg" decimals={1} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Healthy range</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-400 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Breeds</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={42} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Unique breeds</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between space-x-2">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cats, breeds..."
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
          <CardTitle>Registered Cats</CardTitle>
          <CardDescription>
            Detailed list of all cats including medical and owner info.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cat Profile</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Breed</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Health Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCats.map((cat) => (
                <TableRow key={cat.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 rounded-lg">
                        <AvatarImage src={cat.image} alt={cat.name} className="object-cover" />
                        <AvatarFallback>{cat.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{cat.name}</span>
                        <span className="text-xs text-muted-foreground">{cat.gender}, {cat.age}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={cat.owner.image} alt={cat.owner.name} />
                        <AvatarFallback>{cat.owner.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{cat.owner.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{cat.breed}</TableCell>
                  <TableCell>
                    <div className="flex flex-col text-sm text-muted-foreground">
                      <span>{cat.weight}</span>
                      <span>{cat.color}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {cat.vaccinated && (
                        <Badge variant="outline" className="border-emerald-500 text-emerald-500">
                          Vaccinated
                        </Badge>
                      )}
                      {cat.spayed && (
                        <Badge variant="outline" className="border-blue-500 text-blue-500">
                          Spayed/Neutered
                        </Badge>
                      )}
                      {!cat.vaccinated && !cat.spayed && (
                        <span className="text-sm text-muted-foreground italic">No records</span>
                      )}
                    </div>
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
                        <DropdownMenuItem>View Medical Records</DropdownMenuItem>
                        <DropdownMenuItem>View Owner Profile</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Remove Profile</DropdownMenuItem>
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
