# site-template

Molde dos sites do Pablo (Astro + React em ilhas + Tailwind v4 + shadcn/ui), extraído do RondonITA.
Regras e passo a passo em [`CLAUDE.md`](CLAUDE.md); padrões gerais em
[pablocarvalho0/padroes](https://github.com/pablocarvalho0/padroes).

## Como rodar

Precisa de Node 22 (veja `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
```

| Script               | O que faz                                                   |
| -------------------- | ----------------------------------------------------------- |
| `npm run dev`        | servidor local com recarga instantânea                      |
| `npm run build`      | gera o site estático em `dist/`                             |
| `npm run lint`       | ESLint (inclui regras de acessibilidade)                    |
| `npm run format`     | Prettier (formata tudo); `format:check` só confere          |
| `npm run check`      | `astro check` + `tsc` (tipos e o schema do `site.json`)     |
| `npm run og`         | gera `public/og.png` (precisa do Playwright com Chromium)   |
| `npm run lighthouse` | Lighthouse CI no `dist/` (rode `npm run build` antes)       |
