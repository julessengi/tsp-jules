# TSP-JULES — Glossaire (Gate 0)

Statut : brouillon dérivé des RFC-002 à RFC-017. À valider par l'Architecture Review Board.

| Terme | Définition |
|---|---|
| TSP | Technology, Skills & Performance : environnement personnel de développement, finance et performance. Distinct du CCCZ. |
| TSP-JULES | Plateforme d'intelligence décisionnelle financière (Trading Smart Platform). |
| TMO | Trading Market Ontology (RFC-004) : vocabulaire et modèle conceptuel du marché. |
| TDF | Trading Decision Framework (RFC-005) : cycle de décision, de l'observation à l'apprentissage. |
| TRF | Trading Risk Framework (RFC-006) : règles de risque ; le Risk Guardian en est l'autorité. |
| SAD / DAD / KAD | Documents d'architecture système, de données et de connaissance (RFC-007, 008, 009). |
| Sentinel | Service qui observe et collecte les données de marché. |
| Analyst | Service qui construit le contexte de marché (structure, tendance, volatilité, momentum, liquidité). |
| Strategy Engine | Service qui propose des scénarios compatibles avec le contexte. |
| Probability Engine | Service qui estime la probabilité d'un scénario ; il propose, il ne décide pas. |
| Risk Guardian | Autorité souveraine du risque ; répond uniquement APPROVED, REJECTED ou SUSPENDED. |
| Decision Boundary | Frontière qui transforme une approbation valide en AuthorizedExecution. |
| AuthorizedExecution | Jeton d'autorisation, seul objet accepté par l'Executor. |
| Executor | Service qui exécute uniquement les ordres autorisés (simulation par défaut). |
| Historian | Service qui enregistre décisions, trades et événements. |
| Coach AI | Service d'analyse des performances ; ne modifie jamais les règles de production. |
| Messenger / Automation Hub / Extension Manager | Notifications, automatisations et gestion des plugins. |
| Kill Switch | Arrêt d'urgence suspendant toute nouvelle exécution. |
| Simulation-first | Mode par défaut : aucune exécution réelle sans autorisation explicite et auditée. |
| Gate | Point de contrôle obligatoire entre deux phases ; aucun Gate ne peut être sauté. |
| ADR | Architecture Decision Record. |
| Hypothèse / Scénario / Probabilité | Explication possible du marché / trajectoire envisagée / estimation chiffrée, jamais une certitude. |
| Correlation ID / Causation ID | Identifiants qui relient un événement à sa chaîne de décision et à sa cause directe. |
| Refresh token rotation | Chaque refresh token est à usage unique ; sa réutilisation révoque toutes les sessions. |
| Capteur | Indicateur technique (RSI, EMA, ATR…) : il mesure, il ne décide pas. |
