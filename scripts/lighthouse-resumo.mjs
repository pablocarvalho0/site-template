// Lê .lighthouseci/ e imprime uma tabela em Markdown com a mediana de cada categoria
// e o link do relatório completo (quando enviado ao temporary-public-storage).
import { existsSync, readFileSync, readdirSync } from "node:fs";

const dir = ".lighthouseci";
if (!existsSync(dir)) {
  console.log("### Lighthouse\n\nSem resultados (.lighthouseci/ não existe).");
  process.exit(0);
}
const runs = readdirSync(dir)
  .filter((f) => /^lhr-.*\.json$/.test(f))
  .map((f) => JSON.parse(readFileSync(`${dir}/${f}`, "utf8")));
const cats = [
  ["performance", "Performance"],
  ["accessibility", "Acessibilidade"],
  ["best-practices", "Boas práticas"],
  ["seo", "SEO"],
];
const mediana = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};
let links = {};
if (existsSync(`${dir}/links.json`)) links = JSON.parse(readFileSync(`${dir}/links.json`, "utf8"));
const linhas = cats.map(([id, nome]) => {
  const v = Math.round(mediana(runs.map((r) => r.categories[id]?.score ?? 0)) * 100);
  return `| ${nome} | ${v} | ${v >= 95 ? "✅" : "❌"} |`;
});
const relatorio = Object.values(links)[0];
console.log(
  [
    "### Lighthouse (mobile, mediana de " + runs.length + " execuções)",
    "",
    "| Categoria | Nota | Meta ≥ 95 |",
    "| - | - | - |",
    ...linhas,
    "",
    relatorio ? `Relatório completo: ${relatorio}` : "",
  ].join("\n"),
);
