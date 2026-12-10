import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  perguntas: { pergunta: string; resposta: string }[];
}

/** Ilha React: perguntas frequentes em accordion (shadcn/ui + Radix, acessível por teclado). */
export default function Faq({ perguntas }: Props) {
  return (
    <section id="faq" className="bg-white px-5 py-16 sm:py-24" aria-labelledby="faq-titulo">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold tracking-widest text-destaque uppercase">Dúvidas</p>
        <h2
          id="faq-titulo"
          className="mt-2 text-3xl font-extrabold text-marca-escuro sm:text-4xl"
        >
          Perguntas frequentes
        </h2>
        <Accordion type="single" collapsible className="mt-8">
          {perguntas.map((p, i) => (
            <AccordionItem key={p.pergunta} value={`p-${i}`}>
              <AccordionTrigger className="text-marca-escuro">{p.pergunta}</AccordionTrigger>
              <AccordionContent className="text-slate-700">{p.resposta}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
