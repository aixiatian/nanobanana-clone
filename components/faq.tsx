import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "What is Nano Banana?",
      answer:
        "Nano Banana is an advanced AI-powered image editing tool that allows you to transform images using simple text prompts. Our model delivers consistent character editing and scene preservation that surpasses other AI tools.",
    },
    {
      question: "How does the AI image editing work?",
      answer:
        "Simply upload your image and describe the changes you want in natural language. Our AI understands context and intent, applying sophisticated edits while preserving the original character and scene integrity.",
    },
    {
      question: "What file formats are supported?",
      answer:
        "We support all major image formats including JPG, PNG, WebP, and more. Maximum file size is 50MB per image.",
    },
    {
      question: "Can I process multiple images at once?",
      answer:
        "Yes! Our batch processing feature allows you to edit up to 9 images simultaneously, perfect for maintaining consistency across a series of photos.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes, we offer a free trial with limited credits so you can experience the power of Nano Banana before committing to a subscription.",
    },
    {
      question: "How does Nano Banana compare to Flux Kontext?",
      answer:
        "Our advanced model delivers superior character consistency and scene preservation compared to Flux Kontext, with faster processing times and more accurate interpretation of natural language prompts.",
    },
  ]

  return (
    <section id="faq" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-pretty leading-relaxed">
              Everything you need to know about Nano Banana
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
