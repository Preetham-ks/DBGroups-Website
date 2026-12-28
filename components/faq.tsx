import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FAQS = [
  {
    q: 'Do you handle both construction and interior design?',
    a: 'Yes. DB Group is a single, integrated studio. We manage architecture, construction, and interior design under one contract, so you have one accountable team from the first sketch to the final styling.',
  },
  {
    q: 'What types of projects do you take on?',
    a: 'We work on private residences, villas, apartments, renovations, and select commercial spaces such as boutique hotels and offices. Whether it is a ground-up build or a refined remodel, we tailor our team to suit.',
  },
  {
    q: 'How is pricing structured?',
    a: 'After an initial discovery call and site visit, we provide a transparent, fixed-scope proposal. You will know your budget and timeline before any work begins, with no hidden surprises.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Timelines vary with scope. Interior projects often run 8–16 weeks, while full builds can take several months. We share a detailed schedule during the design phase and keep you updated weekly.',
  },
  {
    q: 'Can I see progress while you build?',
    a: 'Absolutely. You receive weekly progress updates, scheduled site walkthroughs, and a single point of contact available throughout the build.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-32">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Questions
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Everything you need to know
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Still curious? Reach out and our team will gladly walk you through
            the details of your specific project.
          </p>
        </div>

            <Accordion className="w-full">
            {FAQS.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/60">
              <AccordionTrigger className="text-left font-serif text-lg text-foreground hover:text-primary hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
