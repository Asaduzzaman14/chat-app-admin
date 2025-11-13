"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, FileImage, X } from "lucide-react"

export default function HelpCenterPage() {
  const [attachedFiles, setAttachedFiles] = useState([
    "46329djkfsn52462.jpg",
    "46293abcxzy12345.png",
    "46012lmnopq67890.jpg",
    "46123wxyzabc45678.gif",
  ])

  const removeFile = (index: number) => {
    setAttachedFiles((files) => files.filter((_, i) => i !== index))
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Help Center</h1>
        <p className="text-gray-600 text-sm leading-relaxed">
          Share the issue you're facing recently. One of our representative will reach out to you soon. Till then hold
          your calm. Thank you!
        </p>
      </div>

      {/* Message Input */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-3">Drop your message</h2>
        <Textarea
          placeholder="Your message here"
          className="min-h-[120px] bg-white border border-gray-200 rounded-lg resize-none"
        />
      </div>

      {/* File Attachment */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Attach files</h2>

        {/* Upload Area */}
        <Card className="border-2 border-dashed border-gray-300 bg-white mb-4">
          <CardContent className="flex flex-col items-center justify-center py-8">
            <Upload className="h-12 w-12 text-gray-400 mb-3" />
            <p className="text-gray-500 text-sm">Add screenshots,</p>
          </CardContent>
        </Card>

        {/* Attached Files */}
        <div className="space-y-2">
          {attachedFiles.map((filename, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="flex items-center justify-between p-3">
                <div className="flex items-center space-x-3">
                  <FileImage className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-700">{filename}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="h-8 w-8 p-0 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* File Count */}
      <div className="mb-6">
        <p className="text-sm text-gray-600">{attachedFiles.length} jpg files added</p>
      </div>

      {/* Submit Button */}
      <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full h-12 text-base font-medium">
        Submit your inquiry
      </Button>
    </div>
  )
}
