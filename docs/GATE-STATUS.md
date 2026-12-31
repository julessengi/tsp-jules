# TSP-JULES — Statut des Gates

Mis à jour le 2026-12-21. Source de vérité : preuves d'exécution uniquement.

## Règle : un seul Gate actif à la fois

Le Gate N+1 ne démarre (code et merge) qu'après la validation du Gate N. Tout travail anticipé est marqué « préparatoire » et ne compte pas comme validé. Un seul agent écrit dans le dépôt à la fois, ou chaque agent travaille sur sa propre branche.

## Statut

| Gate | Statut | Preuve / blocage |
|---|---|---|
| 0 – Fondation | Partiel | RFC-002 à 017, ADR et C4 présents. Manquent : Engineering Constitution, Project Charter. Glossaire en brouillon (`docs/GLOSSARY.md`). |
| 1 – Infrastructure | **Quasi franchi (CI verte)** | Run GitHub Actions `42deb82` réussi (PostgreSQL + Redis réels : migration, seed, build, tests, démarrage API, smoke test auth/rotation). Restent : build de l'image Docker et validation de `docker-compose.yml` (job `docker-image` ajouté, à confirmer), exécution locale (VT-x), monitoring minimal à documenter. |
| 2 – Connectivité marché | Préparatoire | Simulateur et lecture Deriv publique (`docs/GATE2-MARKET-DATA.md`). URL Deriv à valider, aucun test réseau réel. |
| 3 à 7 | Non démarrés | Dépendent des Gates précédents. |

## Prochaines actions

1. Lire le résultat de la CI GitHub et corriger si nécessaire.
2. Activer VT-x dans le BIOS pour la validation locale.
3. Fournir la Constitution et la Charter (décisions du propriétaire).
4. Valider l'URL et le protocole Deriv contre la documentation officielle.
