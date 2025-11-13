"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, X, Headphones } from "lucide-react"

export default function SplashPage() {
  const [showModal, setShowModal] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-300 flex flex-col items-center justify-center p-4 relative">
      {/* Warning Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-sm bg-gray-200 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              <X size={20} />
            </button>
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="text-yellow-500" size={32} />
              </div>
              <h2 className="text-lg font-semibold text-yellow-600 mb-4">Warning!</h2>
              <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                Your account has been suspended temporarily. For more information and help you can contact to the
                support team now.
              </p>
              <Button className="w-full bg-gray-600 hover:bg-gray-700 text-white">
                <Headphones className="mr-2" size={16} />
                Contact Support
              </Button>
            </CardContent>
            {/* Modal arrow */}
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[12px] border-l-transparent border-r-transparent border-t-gray-200"></div>
            </div>
          </Card>
        </div>
      )}

      {/* Bottom Content */}
      <div className="absolute bottom-20 text-center text-white px-6">
        <h1 className="text-2xl font-bold mb-4">Profile Market</h1>
        <p className="text-sm leading-relaxed opacity-90">
          Your all-in-one platform to connect, trade, and socialize with excellent people world wide. An international
          platform for all.
        </p>
      </div>
    </div>
  )
}
