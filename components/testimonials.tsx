import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Digital Artist",
      avatar: "/professional-woman-portrait.png",
      content:
        "Nano Banana has completely transformed my workflow. The AI understands exactly what I want and delivers stunning results every time.",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Content Creator",
      avatar: "/professional-man-portrait.png",
      content: "The best AI image editor I've used. The natural language processing is incredible - it just works!",
      rating: 5,
    },
    {
      name: "Emily Watson",
      role: "Photographer",
      avatar: "/photographer-portrait.png",
      content: "I was skeptical at first, but Nano Banana exceeded all my expectations. The quality is unmatched.",
      rating: 5,
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">What Our Users Say</h2>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied creators who trust Nano Banana for their image editing needs
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mb-6 text-sm text-foreground leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
