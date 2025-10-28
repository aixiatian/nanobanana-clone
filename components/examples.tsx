import { Card } from "@/components/ui/card"

export function Examples() {
  const examples = [
    {
      title: "Portrait Enhancement",
      before: "/portrait-before-editing.jpg",
      after: "/enhanced-portrait-with-professional-lighting.jpg",
      prompt: "Professional studio lighting, enhanced details, cinematic look",
    },
    {
      title: "Scene Transformation",
      before: "/daytime-city-street.jpg",
      after: "/same-street-at-golden-hour-sunset.jpg",
      prompt: "Transform to golden hour, warm sunset lighting, dramatic sky",
    },
    {
      title: "Style Transfer",
      before: "/regular-photo-of-person.jpg",
      after: "/same-person-in-anime-art-style.jpg",
      prompt: "Convert to anime art style, vibrant colors, detailed illustration",
    },
    {
      title: "Object Addition",
      before: "/empty-room-interior.png",
      after: "/same-room-with-modern-furniture.jpg",
      prompt: "Add modern furniture, minimalist design, natural lighting",
    },
  ]

  return (
    <section id="examples" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">Showcase Gallery</h2>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            See the incredible transformations powered by Nano Banana's AI technology
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {examples.map((example, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="space-y-3 p-4">
                <div className="space-y-2">
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <img
                      src={example.before || "/placeholder.svg"}
                      alt={`${example.title} before`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 rounded-md bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur-sm">
                      Before
                    </div>
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <img
                      src={example.after || "/placeholder.svg"}
                      alt={`${example.title} after`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 rounded-md bg-primary/80 px-2 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                      After
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">{example.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{example.prompt}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
