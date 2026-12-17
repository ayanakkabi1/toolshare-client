#!/usr/bin/env bash
#
# commit-sprint3.sh
#
# Pour chaque ticket Jira : crée une branche depuis origin/dev, restaure les
# fichiers correspondants depuis le snapshot local, commit (avec date
# rétroactive), push, ouvre une PR vers dev et la merge. Puis passe au ticket
# suivant sur la dev à jour.
#
# Usage :
#   ./commit-sprint3.sh            # exécution complète
#   DRY_RUN=1 ./commit-sprint3.sh  # affiche le plan sans rien exécuter
#
# Prérequis : git, gh authentifié, working tree contenant tout le travail.

set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

DEV="dev"
SNAP="tmp/sprint3-snapshot"
DRY_RUN="${DRY_RUN:-0}"
MERGE_CMD="${MERGE_CMD:-gh pr merge --merge}"
SITE="ayanakkabi2annee.atlassian.net"

log() { printf '\n\033[1;34m== %s\033[0m\n' "$*"; }
run() {
  if [ "$DRY_RUN" = "1" ]; then printf '  [dry-run] %s\n' "$*"; else "$@"; fi
}

# ---------------------------------------------------------------------------
# Plan : branch | date | ticket | sujet | fichiers (depuis le snapshot)
# L'ordre respecte les dépendances : les fichiers "feuilles" avant les pages
# et App.jsx qui les importent.
# ---------------------------------------------------------------------------
PLAN=$(cat <<'EOF'
feat/tc-49-query-keys|2026-12-01T09:30:00+01:00|TC-49|feat(TC-49): centraliser les query keys des ressources|src/config/queryKeys.js src/config/invalidation.js
feat/tc-52-services-api|2026-12-01T10:15:00+01:00|TC-52|feat(TC-52): étendre les services API métier|src/services/api.js
feat/tc-53-composants-partages|2026-12-01T11:00:00+01:00|TC-53|feat(TC-53): ajouter les composants UI partagés|src/composants/PageStates.jsx src/composants/ResourceUI.jsx src/composants/ToolshareLogo.jsx src/services/presentation.js
feat/tc-57-erreurs-401-403|2026-12-01T11:30:00+01:00|TC-57|test(TC-57): couvrir la gestion des erreurs 401 et 403|src/config/axios.js src/config/axios.test.js
feat/tc-14-session-utilisateur|2026-12-01T14:00:00+01:00|TC-14|fix(TC-14): finaliser la gestion de session utilisateur|src/contexts/AuthContext.jsx src/services/auth.js src/composants/RequireAuth.jsx src/contexts/AuthContext.test.jsx src/services/auth.test.js
feat/tc-55-page-login|2026-12-01T15:00:00+01:00|TC-55|feat(TC-55): finaliser la page de connexion|src/pages/LoginPage.jsx
feat/tc-54-tailwind-responsive|2026-12-02T09:30:00+01:00|TC-54|style(TC-54): adopter Tailwind et les écrans responsives|tailwind.config.js postcss.config.js package.json package-lock.json src/index.css
feat/tc-61-formulaire-reservation|2026-12-02T10:30:00+01:00|TC-61|feat(TC-61): construire le formulaire de réservation|src/pages/client/ReservationModal.jsx
feat/tc-62-conflits-reservation|2026-12-02T11:15:00+01:00|TC-62|feat(TC-62): gérer les conflits de réservation|src/pages/client/useAvailabilityCheck.js
feat/tc-63-mutation-reservation|2026-12-02T14:00:00+01:00|TC-63|feat(TC-63): créer la mutation de réservation|src/pages/client/useCreateReservation.js
feat/tc-59-liste-magasins|2026-12-03T09:30:00+01:00|TC-59|feat(TC-59): implémenter la liste des magasins|src/pages/client/queries.js src/pages/client/StoresPage.jsx
feat/tc-60-catalogue-filtres|2026-12-03T11:00:00+01:00|TC-60|feat(TC-60): implémenter le catalogue, la recherche et les filtres|src/pages/client/CatalogPage.jsx src/pages/client/ToolDetailPage.jsx
feat/tc-64-mes-reservations|2026-12-03T14:30:00+01:00|TC-64|feat(TC-64): implémenter mes réservations|src/pages/client/MyReservationsPage.jsx src/pages/client/ClientDashboard.jsx
feat/tc-65-dashboard-manager|2026-12-03T16:00:00+01:00|TC-65|feat(TC-65): construire le tableau de bord manager|src/pages/manager/ManagerDashboard.jsx src/pages/manager/ManagerUsersPage.jsx
feat/tc-66-materiel-manager|2026-12-04T09:30:00+01:00|TC-66|feat(TC-66): gérer les matériels du magasin|src/pages/manager/ManagerEquipmentPage.jsx
feat/tc-67-remise|2026-12-04T10:30:00+01:00|TC-67|feat(TC-67): implémenter la remise|src/pages/manager/useCheckoutReservation.js
feat/tc-68-retour|2026-12-04T11:15:00+01:00|TC-68|feat(TC-68): implémenter le retour|src/pages/manager/useReturnReservation.js src/pages/manager/ManagerReservationsPage.jsx
feat/tc-69-dashboard-admin|2026-12-04T14:00:00+01:00|TC-69|feat(TC-69): construire le dashboard administrateur|src/pages/admin/AdminDashboard.jsx
feat/tc-70-magasins-admin|2026-12-04T15:00:00+01:00|TC-70|feat(TC-70): implémenter la gestion des magasins|src/pages/admin/AdminStoresPage.jsx
feat/tc-71-utilisateurs-admin|2026-12-04T16:00:00+01:00|TC-71|feat(TC-71): implémenter la gestion des utilisateurs|src/pages/admin/AdminAccountsPage.jsx
feat/tc-72-supervision-reservations|2026-12-05T09:30:00+01:00|TC-72|feat(TC-72): implémenter la supervision globale|src/pages/admin/AdminReservationsPage.jsx
feat/tc-15-protection-routes|2026-12-05T11:00:00+01:00|TC-15|feat(TC-15): protéger les routes selon les rôles|src/composants/RoleGuard.jsx src/layouts/AppLayout.jsx
feat/tc-58-router-par-role|2026-12-05T14:30:00+01:00|TC-58|feat(TC-58): configurer React Router par rôle|src/App.jsx
feat/tc-87-tests-frontend|2026-12-05T16:00:00+01:00|TC-87|test(TC-87): valider la sécurité et les tests frontend|src/app.test.jsx
feat/tc-88-docker|2026-12-06T09:30:00+01:00|TC-88|feat(TC-88): conteneuriser le frontend|Dockerfile docker-compose.yml nginx.conf .dockerignore
feat/tc-89-cicd|2026-12-06T10:30:00+01:00|TC-89|ci(TC-89): mettre en place la CI/CD Docker Hub|.github/workflows/ci-cd.yml
feat/tc-90-documentation|2026-12-06T11:30:00+01:00|TC-90|docs(TC-90): finaliser la documentation technique|README.md .env.example
EOF
)

# ---------------------------------------------------------------------------
# Étape 0 : snapshot de tout le travail en cours
# ---------------------------------------------------------------------------
log "Snapshot du travail en cours -> $SNAP"
if [ "$DRY_RUN" = "1" ]; then
  echo "  git checkout -b $SNAP && git add -A && git commit"
else
  git checkout -b "$SNAP"
  git add -A
  git commit -m "chore: snapshot sprint 3 (temporaire)" >/dev/null
fi

# ---------------------------------------------------------------------------
# Boucle sur le plan
# ---------------------------------------------------------------------------
TOTAL=$(printf '%s\n' "$PLAN" | grep -c .)
IDX=0

printf '%s\n' "$PLAN" | while IFS='|' read -r branch date ticket subject files; do
  IDX=$((IDX + 1))
  log "[$IDX/$TOTAL] $ticket — $subject  ($branch @ $date)"

  run git fetch origin
  run git checkout -b "$branch" "origin/$DEV"

  for f in $files; do
    if git cat-file -e "$SNAP:$f" 2>/dev/null; then
      run git checkout "$SNAP" -- "$f"
    else
      echo "  ⚠️  $f absent du snapshot — ignoré"
    fi
  done

  # Rien à committer pour cette branche ? on passe
  if [ "$DRY_RUN" != "1" ] && git diff --cached --quiet; then
    echo "  (aucun changement vs origin/$DEV — branche ignorée)"
    run git checkout --detach "origin/$DEV"
    continue
  fi

  run env GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" \
    git commit -m "$subject"

  run git push -u origin "$branch"

  if [ "$DRY_RUN" = "1" ]; then
    echo "  [dry-run] gh pr create --base $DEV --head $branch"
    echo "  [dry-run] $MERGE_CMD $branch"
  else
    gh pr create --base "$DEV" --head "$branch" \
      --title "$subject" \
      --body "Ticket : https://$SITE/browse/$ticket"
    $MERGE_CMD "$branch" || {
      echo "  ⚠️  Merge échoué pour $branch — merge manuellement puis relance." >&2
      exit 1
    }
  fi
done

log "Terminé."
echo "Le snapshot est conservé sur la branche $SNAP (locale, non poussée)."
echo "Retourne sur dev : git checkout $DEV && git pull"
