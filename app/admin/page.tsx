"use client"

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, CreditCard, DollarSign, FileText, TrendingUp, UserCheck, Users } from "lucide-react";
import { useGetData } from "../utils/fetch/axiosConfig/FetchData";

export default function AdminDashboard() {

  // dashboard

  const { data, isLoading } = useGetData<any>(
    ["dashboard",],
    `/dashboard`
  );

  const stats = [
    {
      title: "Total Users",
      value: data?.data?.totalUsers,
      icon: Users,
      change: "+12%",
      changeType: "positive",
    },
    {
      title: "Total Posts",
      value: data?.data?.totalPosts,
      icon: FileText,
      change: "+8%",
      changeType: "positive",
    },
    {
      title: "Total Posts",
      value: data?.data?.totalPosts,
      icon: FileText,
      change: "+8%",
      changeType: "positive",
    },
    {
      title: "Total Revenue",
      value: "$45,678",
      icon: DollarSign,
      change: "+15%",
      changeType: "positive",
    },
    {
      title: "Pending Deals",
      value: "39",
      icon: TrendingUp,
      change: "-5%",
      changeType: "negative",
    },
  ]

  const recentActivity = [
    {
      type: "New User Registration",
      user: "John Doe",
      time: "2 minutes ago",
      status: "success",
    },
    {
      type: "Post Reported",
      user: "Jane Smith",
      time: "15 minutes ago",
      status: "warning",
    },
    {
      type: "Payment Completed",
      user: "Mike Johnson",
      time: "1 hour ago",
      status: "success",
    },
    {
      type: "Account Suspended",
      user: "Sarah Wilson",
      time: "2 hours ago",
      status: "error",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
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

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full ${activity.status === "success"
                      ? "bg-green-500"
                      : activity.status === "warning"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                      }`}
                  />
                  <div>
                    <p className="font-medium text-gray-900">{activity.type}</p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <UserCheck className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Manage Users</h3>
            <p className="text-sm text-gray-600">View and manage all registered users</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <FileText className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Review Posts</h3>
            <p className="text-sm text-gray-600">Monitor and approve new listings</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <CreditCard className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Payment Reports</h3>
            <p className="text-sm text-gray-600">Track transactions and revenue</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
