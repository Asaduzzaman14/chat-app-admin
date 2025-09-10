"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Search, MoreVertical, Info, Check, X } from "lucide-react"

export default function UsersBudgetPage() {
  const users = [
    {
      name: "Shabnam Akter",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$14.14",
      duration: "(10 days) 6th April-15 April",
      paid: "$14.14",
    },
    {
      name: "John Doe",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$20.20",
      duration: "(15 days) 16th April-1st May",
      paid: "$20.20",
    },
    {
      name: "Jane Smith",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$25.25",
      duration: "(12 days) 2nd May-13th May",
      paid: "$25.25",
    },
    {
      name: "Ali Khan",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$18.18",
      duration: "(8 days) 14th May-21st May",
      paid: "$18.18",
    },
    {
      name: "Maria Lopez",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$22.22",
      duration: "(14 days) 22nd May-4th June",
      paid: "$22.22",
    },
    {
      name: "David Lee",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$30.30",
      duration: "(20 days) 5th June-25th June",
      paid: "$30.30",
    },
    {
      name: "Sophia Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$19.19",
      duration: "(11 days) 26th June-6th July",
      paid: "$19.19",
    },
    {
      name: "Michael Brown",
      avatar: "/placeholder.svg?height=40&width=40",
      budget: "$17.17",
      duration: "(9 days) 7th July-15th July",
      paid: "$17.17",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-black text-sm">
        <span>5:13 PM</span>
        <div className="flex items-center space-x-1">
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center p-4">
        <ArrowLeft className="h-6 w-6 text-gray-900" />
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Search" className="bg-white border border-gray-200 pl-10 h-10" />
        </div>
      </div>

      {/* Users Budget List */}
      <div className="px-4 space-y-3">
        {users.map((user, index) => (
          <Card key={index} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="p-1">
                  <MoreVertical className="h-4 w-4 text-gray-400" />
                </Button>
              </div>

              <div className="space-y-1 text-sm mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">💰 Budget</span>
                  <span className="text-gray-900">: {user.budget}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">📅 Duration</span>
                  <span className="text-gray-900">: {user.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">💳 Paid</span>
                  <span className="text-gray-900">: {user.paid}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between">
                <Button variant="ghost" size="sm" className="p-2 rounded-full">
                  <Info className="h-4 w-4 text-gray-400" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 rounded-full">
                  <Check className="h-4 w-4 text-gray-400" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 rounded-full">
                  <X className="h-4 w-4 text-gray-400" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
