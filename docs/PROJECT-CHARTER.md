# TSP-JULES — Project Charter (BROUILLON, à valider par le propriétaire)

Statut : brouillon dérivé des documents existants. Les champs marqués « À DÉFINIR » demandent une décision du propriétaire ; aucune valeur n'est inventée.

## 1. Mission
Construire une plateforme d'intelligence financière qui observe, comprend, décide, protège le capital, exécute (en simulation d'abord) et apprend, afin d'améliorer la qualité des décisions de trading (RFC-002).

## 2. Propriétaire et gouvernance
- Propriétaire du projet : Julio Selemani.
- Architecture Review Board : Julio Selemani et l'assistant IA (RFC-003, §15).

## 3. Périmètre
Dans le périmètre : backend NestJS/PostgreSQL/Redis, authentification et administration, données de marché (simulation puis lecture publique), moteurs d'analyse et de probabilité, Risk Guardian, exécution en démonstration, journal et apprentissage, tableau de bord.

Hors périmètre : projets institutionnels du CCCZ, trading réel sans autorisation explicite, promesse de rendement.

## 4. Livrables par phase
Phase 0 Fondation · 1 Plateforme · 2 Données de marché · 3 Intelligence · 4 Risk Engine · 5 Exécution (démo) · 6 Connaissance · 7 Dashboard · 8 Optimisation · 9 Production (RFC-003).

## 5. Contraintes connues
- Poste de développement : 6 Go de RAM ; virtualisation (VT-x) désactivée, donc Docker local indisponible pour l'instant ; la CI GitHub fournit la preuve d'exécution.
- Charge soutenable : une seule priorité active ; pas de multiplication des projets sans justification économique.
- Séparation stricte TSP / CCCZ.

## 6. Critères de succès
Qualité des décisions, protection du capital, robustesse de l'architecture, capacité d'évolution (RFC-003, §12 et §18).

## 7. Risques majeurs identifiés
| Risque | Mitigation |
|---|---|
| Exécution non validée localement | CI GitHub avec PostgreSQL/Redis ; activer VT-x |
| Garde de décision incomplet (stub, pas d'anti-rejeu) | Traité avant le Gate 4 |
| Dispersion / travail parallèle sur le dépôt | Règle « un Gate actif » ; un agent à la fois ou branches séparées |
| Dépendance à une API externe (Deriv) | Adaptateur isolé, lecture seule, URL à valider |

## 8. À DÉFINIR par le propriétaire
- Budget (temps et coût) : À DÉFINIR
- Objectif de revenu lié au projet : À DÉFINIR
- Date cible Gate 1 / Gate 2 : À DÉFINIR
- Capital et limites de risque de référence : À DÉFINIR

## Validation
- [ ] Relu par le propriétaire
- Date d'approbation : ____
