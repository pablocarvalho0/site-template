import { z } from "zod";
import raw from "./site.json";

/** Link que ainda pode não existir (null = não mostrar). */
const urlOpcional = z.url().nullable();

export const siteSchema = z.object({
  meta: z.object({
    nome: z.string().min(1),
    titulo: z.string().min(1),
    descricao: z.string().min(50).max(170),
    idioma: z.string(),
    /** Imagem de compartilhamento em public/ (1200x630), ou null. Gere com `npm run og`. */
    ogImagem: z.string().min(1).nullable(),
    ogAlt: z.string(),
  }),
  links: z.object({
    cta: z.url(),
    instagram: urlOpcional,
    email: z.email().nullable(),
  }),
  hero: z.object({
    selo: z.string().nullable(),
    titulo: z.string(),
    destaque: z.string(),
    subtitulo: z.string(),
    texto: z.string(),
    cta: z.string(),
    aviso: z.string().nullable(),
  }),
  passos: z.object({
    rotulo: z.string(),
    titulo: z.string(),
    itens: z
      .array(z.object({ titulo: z.string(), texto: z.string() }))
      .min(1)
      .max(6),
  }),
  faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).min(1),
  rodape: z.object({ texto: z.string() }),
});

export type Site = z.infer<typeof siteSchema>;

/** Conteúdo validado. Um erro aqui quebra o build: é de propósito. */
export const site: Site = siteSchema.parse(raw);
