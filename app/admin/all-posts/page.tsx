"use client"
import { Card, CardContent } from "@/components/ui/card"

export default function AllPostsPage() {
  const posts = [
    {
      id: 1,
      type: "YouTube Channel",
      icon: "🔴",
      orderId: "8558754747",
      posted: "1 day ago",
      seller: "Ahnaf Adil",
      buyer: "Faruk Ahmed",
      link: "https://www.youtube.com/",
      price: "$50:25",
      platform: "YouTube",
    },
    {
      id: 2,
      type: "Facebook ID",
      icon: "🔵",
      orderId: "8558754747",
      posted: "1 day ago",
      seller: "Maruf Hasan",
      buyer: "Hossain Mohammad",
      link: "https://facebook.mehedi.com/",
      price: "$50:25",
      platform: "Facebook",
    },
    {
      id: 3,
      type: "Instagram Account",
      icon: "⚫",
      orderId: "8558754748",
      posted: "2 days ago",
      seller: "Sofia Malik",
      buyer: "Zara Khan",
      link: "https://www.instagram.com/",
      price: "$75:30",
      platform: "Instagram",
    },
    {
      id: 4,
      type: "Twitter Account",
      icon: "⚫",
      orderId: "8558754749",
      posted: "3 days ago",
      seller: "Rizwan Ali",
      buyer: "Nazia Aftab",
      link: "https://twitter.com/",
      price: "$45:15",
      platform: "Twitter",
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
        <p className="text-gray-600">Manage all social media account listings</p>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                {/* Platform Icon */}
                <div className="flex-shrink-0">
                  {post.platform === "YouTube" && (
                    <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">▶</span>
                    </div>
                  )}
                  {post.platform === "Facebook" && (
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">f</span>
                    </div>
                  )}
                  {post.platform === "Instagram" && (
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">📷</span>
                    </div>
                  )}
                  {post.platform === "Twitter" && (
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">𝕏</span>
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div className="flex-1">
                  <div className="mb-2">
                    <h3 className="font-semibold text-gray-900">{post.type}</h3>
                    <p className="text-sm text-gray-500">Order ID: {post.orderId}</p>
                    <p className="text-sm text-gray-500">Posted: {post.posted}</p>
                  </div>

                  <div className="space-y-1 text-sm mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">💰 Seller:</span>
                      <span className="text-gray-900">{post.seller}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-600">🏷️ Seller:</span>
                      <span className="text-gray-900">{post.buyer}</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-600">Channel link:</span>
                      <div className="flex items-center space-x-1">
                        {post.platform === "YouTube" && <span className="text-red-500">📺</span>}
                        {post.platform === "Facebook" && <span className="text-blue-500">📘</span>}
                        {post.platform === "Instagram" && <span className="text-purple-500">📷</span>}
                        {post.platform === "Twitter" && <span className="text-black">🐦</span>}
                        <span className="text-blue-500 underline">{post.link}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-gray-600">Price: </span>
                    <span className="font-semibold text-gray-900">{post.price}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
