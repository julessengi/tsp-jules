# TSP-JULES — Statut des Gates

Mis à jour le 2026-12-21. Source de vérité : preuves d'exécution uniquement.

## Règle : un seul Gate actif à la fois

Le Gate N+1 ne démarre (code et merge) qu'après la validation du Gate N. Tout travail anticipé est marqué « préparatoire » et ne compte pas comme validé. Un seul agent écrit dans le dépôt à la fois, ou chaque agent travaille sur sa propre branche.

## Statut

| Gate | Statut | Preuve / blocage |
|---|---|---|
| 0 – Fondation | Partiel | RFC-002 à 017, ADR et C4 présents. Brouillons à valider : `ENGINEERING-CONSTITUTION.md`, `PROJECT-CHARTER.md` (champs « À DÉFINIR »), `GLOSSARY.md`. |
| 1 – Infrastructure | **Techniquement validé en CI** | Run GitHub Actions `71319a2` : les 2 jobs verts (PostgreSQL + Redis réels : migration, seed, build, tests, API, smoke test ; build image Docker + validation compose). Monitoring minimal : `docs/MONITORING.md`. Reste : exécution locale (VT-x) et validation du Gate 0 par le propriétaire. |
| 2 – Connectivité marché | Préparatoire | Simulateur et lecture Deriv publique (`docs/GATE2-MARKET-DATA.md`). URL Deriv à valider, aucun test réseau réel. |
| 3 à 7 | Non démarrés | Dépendent des Gates précédents. |

## Prochaines actions

1. Relire et approuver les brouillons du Gate 0 (Constitution, Charter, Glossaire) et renseigner les champs « À DÉFINIR ».
2. Activer VT-x dans le BIOS pour la validation locale.
3. Valider l'URL et le protocole Deriv contre la documentation officielle.
4. Relire la pull request `setup/local-machine` → `main`.
