"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, TrendingUp, Eye, Clock, DollarSign, Users, Zap } from "lucide-react"

export default function BoostPage() {
  const [activeTab, setActiveTab] = useState("active")

  const boostRequests = [
    {
      id: 1,
      user: "Ahnaf Adil",
      avatar: "/placeholder.svg?height=40&width=40",
      postType: "YouTube Channel",
      title: "Gaming Channel for Sale",
      boostAmount: "$25.00",
      duration: "7 days",
      status: "active",
      views: "1.2K",
      engagement: "85%",
      timeLeft: "5 days left",
      platform: "YouTube",
    },
    {
      id: 2,
      user: "Sofia Malik",
      avatar: "/placeholder.svg?height=40&width=40",
      postType: "Instagram Account",
      title: "Fashion Influencer Account",
      boostAmount: "$40.00",
      duration: "10 days",
      status: "pending",
      views: "856",
      engagement: "92%",
      timeLeft: "Pending approval",
      platform: "Instagram",
    },
    {
      id: 3,
      user: "Maruf Hasan",
      avatar: "/placeholder.svg?height=40&width=40",
      postType: "Facebook Page",
      title: "Business Page with 50K Followers",
      boostAmount: "$35.00",
      duration: "14 days",
      status: "completed",
      views: "2.1K",
      engagement: "78%",
      timeLeft: "Completed",
      platform: "Facebook",
    },
    {
      id: 4,
      user: "Rizwan Ali",
      avatar: "/placeholder.svg?height=40&width=40",
      postType: "Twitter Account",
      title: "Tech News Twitter Account",
      boostAmount: "$20.00",
      duration: "5 days",
      status: "active",
      views: "945",
      engagement: "88%",
      timeLeft: "3 days left",
      platform: "Twitter",
    },
  ]

  const boostStats = [
    {
      title: "Total Boosts",
      value: "156",
      icon: TrendingUp,
      change: "+12%",
      changeType: "positive",
    },
    {
      title: "Active Campaigns",
      value: "23",
      icon: Zap,
      change: "+5%",
      changeType: "positive",
    },
    {
      title: "Total Revenue",
      value: "$3,240",
      icon: DollarSign,
      change: "+18%",
      changeType: "positive",
    },
    {
      title: "Avg. Engagement",
      value: "84%",
      icon: Users,
      change: "+3%",
      changeType: "positive",
    },
  ]

  const filteredBoosts = boostRequests.filter((boost) => {
    if (activeTab === "all") return true
    return boost.status === activeTab
  })

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Boost Management</h1>
        <p className="text-gray-600">Manage post promotions and boost campaigns</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {boostStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4">
                <Badge
                  variant={stat.changeType === "positive" ? "default" : "destructive"}
                  className={stat.changeType === "positive" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                >
                  {stat.change}
                </Badge>
                <span className="text-sm text-gray-500 ml-2">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Search boost campaigns..." className="bg-white border border-gray-200 pl-10 h-10" />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Boosts</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <div className="space-y-4">
            {filteredBoosts.map((boost) => (
              <Card key={boost.id} className="bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={boost.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {boost.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900">{boost.user}</h3>
                        <p className="text-sm text-gray-600">{boost.postType}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        boost.status === "active" ? "default" : boost.status === "pending" ? "secondary" : "outline"
                      }
                      className={
                        boost.status === "active"
                          ? "bg-green-100 text-green-800"
                          : boost.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                      }
                    >
                      {boost.status.charAt(0).toUpperCase() + boost.status.slice(1)}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">{boost.title}</h4>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <span>Platform:</span>
                      <div className="flex items-center space-x-1">
                        {boost.platform === "YouTube" && <span className="text-red-500">📺</span>}
                        {boost.platform === "Instagram" && <span className="text-purple-500">📷</span>}
                        {boost.platform === "Facebook" && <span className="text-blue-500">📘</span>}
                        {boost.platform === "Twitter" && <span className="text-black">🐦</span>}
                        <span>{boost.platform}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-sm text-gray-600 mb-1">
                        <DollarSign className="h-4 w-4" />
                        <span>Amount</span>
                      </div>
                      <p className="font-semibold text-gray-900">{boost.boostAmount}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-sm text-gray-600 mb-1">
                        <Clock className="h-4 w-4" />
                        <span>Duration</span>
                      </div>
                      <p className="font-semibold text-gray-900">{boost.duration}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-sm text-gray-600 mb-1">
                        <Eye className="h-4 w-4" />
                        <span>Views</span>
                      </div>
                      <p className="font-semibold text-gray-900">{boost.views}</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 text-sm text-gray-600 mb-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>Engagement</span>
                      </div>
                      <p className="font-semibold text-gray-900">{boost.engagement}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-600">{boost.timeLeft}</span>
                    <div className="flex space-x-2">
                      {boost.status === "pending" && (
                        <>
                          <Button size="sm" variant="outline" className="text-red-600 border-red-200">
                            Reject
                          </Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            Approve
                          </Button>
                        </>
                      )}
                      {boost.status === "active" && (
                        <Button size="sm" variant="outline" className="text-orange-600 border-orange-200">
                          Pause
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredBoosts.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No boost campaigns found</h3>
            <p className="text-gray-600">No campaigns match the current filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
