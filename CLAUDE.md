# Site: regras do projeto

Siga as regras gerais de https://github.com/pablocarvalho0/padroes (CLAUDE-base.md, NOVO-PROJETO.md e decisoes/).
Em conflito, este arquivo vence.

> Este repo é o **molde** (`pablocarvalho0/site-template`). Num site novo criado a partir dele, troque este
> arquivo pelas regras do projeto (o que é, fonte do briefing, regras de conteúdo) e mantenha a linha acima.

## Arquitetura (decisões 0001 e 0002 do padroes)

- Astro (estático) + ilhas React só onde há interação (`Faq.tsx`) + TypeScript strict + Tailwind CSS v4
  (`@tailwindcss/vite`) + shadcn/ui (`src/components/ui`) + Lucide + Fontsource.
- Fluxo de dados: `src/data/site.json` → validado por `src/data/schema.ts` (zod; erro quebra o build) →
  seções em `src/components/sections/` → `src/pages/index.astro` → HTML estático.
- Todo conteúdo variável fica em `site.json`. Tema (cores, fontes, raios) só em `src/styles/theme.css`.
- `base` vem de `BASE_PATH` e `SITE_URL` no ambiente (CI/Pages); links internos usam `BASE_URL`.
- Mobile first (390px), toques ≥ 44px, contraste AA, tema claro por padrão, sem animação de blocos surgindo.
- CI e deploy chamam os workflows de `pablocarvalho0/workflows` (lint, formato, tipos, build, Lighthouse ≥ 95;
  Pages na `gh-pages` com preview de PR).

## Site novo a partir do molde

1. "Use this template" na org certa (ver NOVO-PROJETO.md do padroes).
2. Trocar `src/data/site.json`, a paleta em `src/styles/theme.css`, `public/favicon.svg`, `scripts/og/og.html`
   (e `npm run og`), o `name` do `package.json`, este CLAUDE.md e o README.
3. Seções novas em `src/components/sections/` (e campos no `schema.ts`).
4. Depois do primeiro deploy: `REPO=dono/repo bash scripts/protect-main.sh` (Pages na gh-pages + proteção da main).
