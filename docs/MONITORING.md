# TSP-JULES — Monitoring minimal (Gate 1)

Statut : documenté le 2026-12-21. Périmètre : ce qui existe réellement dans le code actuel.

## 1. Sondes de santé

| Route | Rôle | Attendu |
|---|---|---|
| `GET /api/v1/health/live` | L'application répond | HTTP 200 |
| `GET /api/v1/health/ready` | PostgreSQL et Redis joignables | HTTP 200 ; sinon indisponible |

- Ces sondes sont vérifiées dans la CI (démarrage de l'API puis smoke test).
- `docker-compose.yml` définit les healthchecks des conteneurs ; la configuration est validée par la CI.

## 2. Journalisation

- Logs HTTP structurés (Pino) avec masquage des identifiants et secrets.
- Niveau réglé par `LOG_LEVEL` (`info` par défaut, `warn` en CI).
- En CI, `backend.log` est conservé comme artefact uniquement en cas d'échec.

## 3. Audit de sécurité

Table `AuditLog` (consultable via `GET /api/v1/admin/audit`, rôle ADMIN) :
connexions réussies et échouées, rafraîchissements de tokens, déconnexions, créations d'utilisateurs, réutilisation d'un refresh token révoqué (`auth.refresh.reuse_detected`).

## 4. Surveillance recommandée en exploitation

| Signal | Seuil proposé | Action |
|---|---|---|
| `health/ready` en échec | 2 échecs consécutifs | Vérifier PostgreSQL/Redis, redémarrer le conteneur |
| `auth.login.failed` répétés | plus de 10 par heure et par IP | Examiner l'audit, bloquer l'IP |
| `auth.refresh.reuse_detected` | toute occurrence | Enquêter ; sessions de l'utilisateur déjà révoquées |
| Réponses 429 | hausse soudaine | Vérifier un abus ou ajuster les limites |
| CI en échec sur `setup/local-machine` ou `main` | tout échec | Corriger avant de poursuivre |

## 5. Limites actuelles

- Pas de métriques (Prometheus), de traces ni d'alertes automatiques : prévus pour la Phase 9 (production).
- Pas de collecte centralisée des logs.
- Aucune exécution locale validée tant que VT-x reste désactivé ; la preuve d'exécution vient de la CI.
