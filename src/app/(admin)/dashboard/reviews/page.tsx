"use client";

import * as React from "react";
import {
  AlertTriangle,
  MessageSquare,
  MoreHorizontal,
  Search,
  Star,
  ThumbsUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { CountUp } from "@/components/ui/count-up";

// Mock data for reviews
const reviews = [
  {
    id: "RV-001",
    user: {
      name: "Sarah Johnson",
      image: "https://i.pravatar.cc/150?u=sarah",
    },
    sitter: {
      name: "Mike Wilson",
      image: "https://i.pravatar.cc/150?u=mike",
    },
    rating: 5,
    comment:
      "Mike was amazing with Luna! She usually hides from strangers but she loved him. He sent daily updates and photos. Highly recommended!",
    date: "2024-03-12",
    status: "published",
    likes: 12,
  },
  {
    id: "RV-002",
    user: {
      name: "David Chen",
      image: "https://i.pravatar.cc/150?u=david",
    },
    sitter: {
      name: "Emma Davis",
      image: "https://i.pravatar.cc/150?u=emma",
    },
    rating: 4,
    comment:
      "Emma is very professional. The only reason for 4 stars is that she was a bit late for the initial meet & greet, but the service itself was perfect.",
    date: "2024-03-15",
    status: "published",
    likes: 3,
  },
  {
    id: "RV-003",
    user: {
      name: "Anonymous User",
      image: null,
    },
    sitter: {
      name: "James Lee",
      image: "https://i.pravatar.cc/150?u=james",
    },
    rating: 1,
    comment:
      "Terrible experience. The litter box wasn't cleaned properly and my cat seemed stressed. Do not recommend.",
    date: "2024-03-10",
    status: "flagged",
    likes: 0,
  },
  {
    id: "RV-004",
    user: {
      name: "Emily White",
      image: "https://i.pravatar.cc/150?u=emily",
    },
    sitter: {
      name: "Mike Wilson",
      image: "https://i.pravatar.cc/150?u=mike",
    },
    rating: 5,
    comment: "Simply the best! Mike went above and beyond.",
    date: "2024-03-18",
    status: "published",
    likes: 8,
  },
  {
    id: "RV-005",
    user: {
      name: "Robert Taylor",
      image: "https://i.pravatar.cc/150?u=robert",
    },
    sitter: {
      name: "Emma Davis",
      image: "https://i.pravatar.cc/150?u=emma",
    },
    rating: 5,
    comment: "Great communication and very reliable.",
    date: "2024-03-17",
    status: "published",
    likes: 2,
  },
];

export default function ReviewsPage() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredReviews = reviews.filter(
    (review) =>
      review.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.sitter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < rating
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reviews</h2>
          <p className="text-muted-foreground">
            Monitor user feedback and ratings for sitters.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Average Rating
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={4.8} decimals={1} duration={2000} />
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <Progress value={96} className="h-2" />
              <span className="text-xs text-muted-foreground">Top 5%</span>
            </div>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={1429} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">+124 this month</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Positive Rate</CardTitle>
            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={94.2} decimals={1} suffix="%" duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">4 or 5 star reviews</p>
          </CardContent>
        </Card>
        <Card className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-400 fill-mode-both">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Flagged</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <CountUp end={3} duration={2000} />
            </div>
            <p className="text-xs text-muted-foreground">Requires moderation</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between space-x-2">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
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
          <CardTitle>Recent Reviews</CardTitle>
          <CardDescription>
            Latest feedback from cat owners about their sitting experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reviewer</TableHead>
                <TableHead>Sitter</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="w-[40%]">Comment</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={review.user.image || undefined}
                          alt={review.user.name}
                        />
                        <AvatarFallback>
                          {review.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">
                        {review.user.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{review.sitter.name}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {renderStars(review.rating)}
                      <span className="text-xs text-muted-foreground">
                        {review.rating}.0
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm line-clamp-2">{review.comment}</p>
                      {review.status === "flagged" && (
                        <Badge
                          variant="destructive"
                          className="w-fit text-[10px] h-5 px-1.5"
                        >
                          Flagged for review
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {review.date}
                    </span>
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
                        <DropdownMenuItem>View Booking</DropdownMenuItem>
                        <DropdownMenuItem>Contact User</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          Remove Review
                        </DropdownMenuItem>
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
  );
}
