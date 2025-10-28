import { Zap, ImageIcon, MessageSquare } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "One-shot Editing",
      description:
        "Transform your images instantly with a single command. No complex workflows or multiple steps required.",
    },
    {
      icon: ImageIcon,
      title: "Multi-image Support",
      description:
        "Process multiple images at once with batch mode. Save time and maintain consistency across your entire project.",
    },
    {
      icon: MessageSquare,
      title: "Natural Language",
      description:
        "Use simple, everyday language to describe your edits. Our AI understands context and intent perfectly.",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
