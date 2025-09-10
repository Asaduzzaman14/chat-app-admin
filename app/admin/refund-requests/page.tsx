"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, MessageCircle, Copy, Headphones } from "lucide-react"

export default function RefundRequestsPage() {
  const refundRequests = [
    {
      id: 1,
      status: "Refund Requested",
      statusColor: "bg-orange-500",
      user: "Ahnaf Adil",
      seller: "Ahnaf Adil",
      buyer: "Faruk Ahmed",
      amount: "$50:25",
      bank: "Islami Bank Bangladesh PLC",
      account: "20025356859685",
      actions: ["Message", "Canceled", "Completed"],
      actionColors: ["bg-gray-500", "bg-red-500", "bg-green-500"],
    },
    {
      id: 2,
      status: "Refund Due",
      statusColor: "bg-red-500",
      user: "Ahnaf Adil",
      seller: "Ahnaf Adil",
      buyer: "Faruk Ahmed",
      amount: "$50:25",
      bank: "Islami Bank Bangladesh PLC",
      account: "20025356859685",
      message: "Requested refund has paid yet.",
      actions: ["Message"],
      actionColors: ["bg-gray-500"],
    },
    {
      id: 3,
      status: "Refund Released",
      statusColor: "bg-blue-500",
      user: "Ahnaf Adil",
      seller: "Ahnaf Adil",
      buyer: "Faruk Ahmed",
      amount: "$50:25",
      bank: "Islami Bank Bangladesh PLC",
      account: "20025356859685",
      message: "Requested refund has paid yet.",
      actions: ["Message"],
      actionColors: ["bg-gray-500"],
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

      {/* Refund Cards */}
      <div className="px-4 space-y-4">
        {refundRequests.map((request) => (
          <Card
            key={request.id}
            className={`border-2 ${
              request.status === "Refund Requested"
                ? "border-orange-200"
                : request.status === "Refund Due"
                  ? "border-red-200"
                  : "border-blue-200"
            }`}
          >
            <CardContent className="p-4">
              {/* Status Badge */}
              <div className="flex justify-center mb-4">
                <Badge className={`${request.statusColor} text-white px-4 py-1 rounded-full`}>{request.status}</Badge>
              </div>

              {/* User Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>AA</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-gray-900">{request.user}</span>
                </div>
                <Button variant="ghost" size="sm" className="text-orange-500">
                  <Headphones className="h-4 w-4" />
                </Button>
              </div>

              {/* Transaction Details */}
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-2">
                  <span>💰 Seller:</span>
                  <span>{request.seller}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>🏷️ Buyer:</span>
                  <span>{request.buyer}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold">Requested Amount:</span>
                  <span className="font-semibold">{request.amount}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>Account:</span>
                  <span>{request.bank}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>Account:</span>
                  <span>{request.account}</span>
                  <Button variant="ghost" size="sm" className="p-0 h-auto">
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              {request.status === "Refund Requested" ? (
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>Message</span>
                  </Button>
                  <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                    Canceled
                  </Button>
                  <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                    Completed
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button variant="ghost" size="sm" className="w-full flex items-center justify-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>Message</span>
                  </Button>
                  {request.message && <p className="text-center text-sm text-gray-500">{request.message}</p>}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
