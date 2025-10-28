"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Upload } from "lucide-react"

interface ImageUploadProps {
  onImageUpload: (imageUrl: string, file: File) => void
}

export function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setPreview(result)
        onImageUpload(result, file)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
        <span className="text-lg">📸</span>
        Reference Image 0/9
      </label>
      <div
        onClick={handleClick}
        className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 p-6 transition-colors hover:border-primary/50 hover:bg-muted/50"
      >
        {preview ? (
          <img src={preview || "/placeholder.svg"} alt="Preview" className="max-h-32 rounded-lg object-contain" />
        ) : (
          <>
            <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Add Image</p>
            <p className="text-xs text-muted-foreground">Max 50MB</p>
          </>
        )}
      </div>
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
    </div>
  )
}
