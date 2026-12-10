#!/usr/bin/env bash
# Configura o repositório no GitHub: visibilidade pública, merge só com histórico linear,
# GitHub Pages servido pela branch gh-pages e proteção da main.
# Rode no SEU terminal (precisa do gh logado como dono do repo: `gh auth login`).
#   bash scripts/protect-main.sh            # precisa de REPO=dono/repo
#   REPO=dono/repo bash scripts/protect-main.sh
set -euo pipefail

REPO="${REPO:?defina REPO=dono/repo}"
echo "Repositório: $REPO"

echo "1/4 Visibilidade pública (Pages grátis exige repo público)"
gh api -X PATCH "repos/$REPO" -F private=false >/dev/null

echo "2/4 Merge: só squash/rebase (histórico linear) e apagar branch após o merge"
gh api -X PATCH "repos/$REPO" \
  -F allow_merge_commit=false -F allow_squash_merge=true -F allow_rebase_merge=true \
  -F delete_branch_on_merge=true >/dev/null

echo "3/4 GitHub Pages pela branch gh-pages (criada pelo primeiro deploy da main)"
if gh api "repos/$REPO/branches/gh-pages" >/dev/null 2>&1; then
  if gh api "repos/$REPO/pages" >/dev/null 2>&1; then
    gh api -X PUT "repos/$REPO/pages" --input - >/dev/null <<'JSON'
{ "source": { "branch": "gh-pages", "path": "/" } }
JSON
  else
    gh api -X POST "repos/$REPO/pages" --input - >/dev/null <<'JSON'
{ "source": { "branch": "gh-pages", "path": "/" } }
JSON
  fi
  gh api "repos/$REPO/pages" --jq '"   Pages: " + .html_url'
else
  echo "   A branch gh-pages ainda não existe: rode de novo depois do primeiro deploy da main."
fi

echo "4/4 Proteção da main"
# - exige PR (sem push direto), 0 aprovações (dono único não se trava)
# - exige o check "ci" (job do ci.yml) passando e branch atualizado (strict)
# - histórico linear, sem force-push, sem exclusão; vale também para admins
gh api -X PUT "repos/$REPO/branches/main/protection" --input - >/dev/null <<'JSON'
{
  "required_status_checks": { "strict": true, "checks": [{ "context": "ci" }] },
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "required_approving_review_count": 0,
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false
  },
  "restrictions": null,
  "required_linear_history": true,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_conversation_resolution": true
}
JSON
gh api "repos/$REPO/branches/main/protection" \
  --jq '"   checks: \(.required_status_checks.checks|map(.context)|join(",")) | strict: \(.required_status_checks.strict) | linear: \(.required_linear_history.enabled) | force-push: \(.allow_force_pushes.enabled) | delete: \(.allow_deletions.enabled) | admins: \(.enforce_admins.enabled)"'
echo "Pronto."
