"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles } from "lucide-react"
import { ImageUpload } from "@/components/image-upload"

export function Editor() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  return (
    <section id="editor" className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">Get Started</h2>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Try The AI Editor</h3>
            <p className="text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
              Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
              commands
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Prompt Engine */}
            <Card className="p-6 border-2 border-primary/20">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Prompt Engine</h3>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">Transform your image with AI-powered editing</p>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button variant="default" size="sm" className="bg-primary text-primary-foreground">
                    <Upload className="mr-2 h-4 w-4" />
                    Image to Image
                  </Button>
                  <Button variant="outline" size="sm">
                    Text to Image
                  </Button>
                </div>

                <ImageUpload onImageUpload={setUploadedImage} />

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Main Prompt
                  </label>
                  <Textarea
                    placeholder="A futuristic city powered by nano technology, golden hour lighting, ultra detailed..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-32 resize-none"
                  />
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Now
                </Button>
              </div>
            </Card>

            {/* Output Gallery */}
            <Card className="p-6 border-2 border-border">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                  <Upload className="h-4 w-4 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">Output Gallery</h3>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>

              <div className="flex min-h-80 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30">
                <div className="text-center">
                  <Upload className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">Ready for Instant generation</p>
                  <p className="text-xs text-muted-foreground">Enter your prompt and unleash the power</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
