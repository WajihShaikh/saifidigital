import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion className="border-t border-border">
      {items.map((f) => (
        <AccordionItem key={f.q} value={f.q} className="border-b border-border">
          <AccordionTrigger className="py-6 text-left text-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
          <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
