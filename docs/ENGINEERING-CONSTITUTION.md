# TSP-JULES — Engineering Constitution (BROUILLON, à valider par l'ARB)

Statut : brouillon dérivé exclusivement des documents existants (RFC-002, 003, 006, 015, 016, ADR-011, README). Aucune règle nouvelle n'est introduite : le propriétaire doit relire, corriger et approuver.

## Article 1 — Primauté du capital
La survie du capital précède toute recherche de performance. Le Risk Guardian est l'autorité souveraine ; aucun module ne peut contourner sa décision (RFC-006).

## Article 2 — Chaîne d'autorité
Le Probability Engine propose, le Risk Guardian décide, l'Executor n'exécute qu'avec une autorisation valide. Tout chemin direct Probabilité → Exécution est interdit (ADR-011).

## Article 3 — Simulation d'abord
Le mode SIMULATION est le mode par défaut. Aucune exécution réelle sans autorisation humaine explicite et contrôles de sécurité audités. `LIVE_TRADING` reste désactivé par défaut.

## Article 4 — Décision humaine
L'IA assiste l'analyse ; elle ne prend pas de décision financière autonome sans contrôle humain.

## Article 5 — Preuve avant déclaration
Aucun résultat n'est déclaré sans preuve d'exécution (tests, CI, journaux). Une simulation n'est jamais présentée comme un résultat réel.

## Article 6 — Documentation et architecture avant développement
Documentation avant développement, architecture avant implémentation, tests avant production, mesure avant optimisation, risque avant profit (RFC-003).

## Article 7 — Gates
Chaque phase est protégée par une Gate Review. Un seul Gate est actif à la fois ; aucun Gate ne peut être sauté (RFC-003, `docs/GATE-STATUS.md`).

## Article 8 — Traçabilité
Toute décision est explicable, reproductible et journalisée, avec identifiants de corrélation et de causalité.

## Article 9 — Sécurité dès la conception
Moindre privilège, zéro confiance, secrets hors dépôt, validation des entrées, audit des actions sensibles (RFC-016).

## Article 10 — Qualité du code
TypeScript strict, tests obligatoires, revue avant fusion, intégration continue verte avant tout passage de Gate (RFC-015).

## Article 11 — Gouvernance
Toute dérogation est documentée, justifiée et approuvée. Les décisions structurantes sont consignées dans le registre des ADR.

## Article 12 — Séparation des périmètres
TSP (activités personnelles) et CCCZ (activités institutionnelles) restent strictement séparés : données, comptes, infrastructures et finances ne sont jamais mélangés.

## Validation
- [ ] Relu par le propriétaire
- [ ] Approuvé par l'ARB
- Date d'approbation : ____
