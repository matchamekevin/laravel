# Déploiement sur Render (backend monolithique + assets)

Ce dépôt contient un `Dockerfile` et un `render.yaml` pour déployer le projet Laravel (backend + assets) sur Render sans modifier l'architecture existante.

Important : ce Dockerfile privilégie la simplicité — il build les assets (npm run build) et installe les dépendances Composer, puis lance `php artisan serve`. C'est suffisant pour un prototype / test gratuit. Pour production, préférez PHP-FPM + Nginx.

Étapes courtes
1. Poussez votre repo sur GitHub (branche `main`).
2. Ouvrez Render (https://render.com) et créez un nouveau service → `Web Service` en choisissant `Docker`.
3. Connectez votre repository GitHub et sélectionnez la branche `main`. Render lira `render.yaml` si présent.
4. Dans Render UI, créez aussi une base Postgres (New → Database → PostgreSQL) et connectez-la au service en ajoutant les variables d'environnement :
   - `DB_CONNECTION=pgsql`
   - `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` (depuis la DB créée)
   - `APP_KEY` (générez localement : `php artisan key:generate --show`)
   - `APP_URL=https://<votre-service>.onrender.com`
5. Déployez. Render build l'image Docker, exécute les étapes de build et lance le container. Le container exécute `php artisan serve` sur le port fourni.

Après le déploiement
- Exécutez les migrations (si non lancées automatiquement) via la console Render ou via un deploy hook :

```bash
php artisan migrate --force
php artisan storage:link
php artisan config:cache
```

Notes & limitations
- `php artisan serve` n'est pas optimisé pour la production (simple et suffisant pour tests/POC). Pour production durable, modifiez le Dockerfile pour utiliser PHP-FPM + Nginx.
- Le stockage local (`storage/`) sur Render est éphémère ; utilisez S3 pour les uploads persistants.
- Configurez les variables d'environnement sensibles dans Render Dashboard (APP_KEY, DB_PASSWORD, MAIL_*).

Besoin d'aide ? Je peux :
- Générer une version Dockerfile plus « production ready » avec Nginx + PHP-FPM.
- Pousser ces fichiers sur GitHub et configurer Render via `render.yaml` automatiquement (si vous me donnez accès au repo).
