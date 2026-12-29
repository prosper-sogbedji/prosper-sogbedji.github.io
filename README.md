# Portfolio — Prosper Sogbedji

Portfolio éditorial sombre et **100 % bilingue (FR / EN)** conçu pour **Prosper Sogbedji** (*Développeur logiciel · Data & IA*), construit avec **Next.js (App Router, export statique)**, **React**, **TypeScript** et **Tailwind CSS**.

## Identité visuelle & métadonnées

- **Palette** : noir obsidienne (`#090d0c`), surface ardoise sombre (`#101715`), ivoire chaud (`#f1efe9`) et accent **vert sauge minéral** (`#7ec4a7`).
- **Typographie** : **Georgia** appliquée à l’ensemble du site, doublée localement par **Gelasio** (`@fontsource/gelasio`) pour un rendu serif fidèle sous Linux/Android et pour la génération de la carte OpenGraph.
- **Favicon & aperçus sociaux** :
  - `src/app/icon.svg` : icône monogramme `ps.` (obsidienne & vert sauge).
  - `public/opengraph-image.png` : carte sociale `1200×630` servie en `image/png` (compatible LinkedIn, WhatsApp et X sur GitHub Pages).

## Routes bilingues

Chaque page possède son miroir exact en français et en anglais :

- `/` ↔ `/en`
- `/projects` ↔ `/en/projects` (et `/projects/[slug]` ↔ `/en/projects/[slug]`)
- `/about` ↔ `/en/about`
- `/blog` ↔ `/en/blog` (et `/blog/[slug]` ↔ `/en/blog/[slug]`)
- `/contact` ↔ `/en/contact`
- `/cv` ↔ `/en/cv` (CV HTML imprimable + bouton de téléchargement PDF)

## Déploiement gratuit sur GitHub Pages

Le projet est configuré pour **GitHub Pages** (`output: "export"`, `trailingSlash: true`, `public/.nojekyll` et `.github/workflows/deploy.yml`).

1. Sur GitHub, créez un dépôt **public** nommé **`prosper-sogbedji.github.io`** (vide, sans README ni `.gitignore`).
2. Depuis ce dossier, effectuez le premier commit et poussez vers `main` :

```powershell
git add .
git commit -m "Initial portfolio release"
git remote add origin https://github.com/prosper-sogbedji/prosper-sogbedji.github.io.git
git push -u origin main
```

3. Sur GitHub, ouvrez **Settings → Pages** et choisissez **Source : GitHub Actions**.
4. À chaque `git push` sur `main`, le workflow `.github/workflows/deploy.yml` compile `out/` et publie automatiquement le site sur **https://prosper-sogbedji.github.io**.

### Brancher plus tard un domaine personnalisé (`is-a.dev`, `.me`, `.com`…)

1. Ajoutez un fichier `public/CNAME` contenant uniquement votre domaine (ex. `prosper-sogbedji.is-a.dev`).
2. Mettez à jour `siteUrl` dans `src/data/site.ts` avec la nouvelle URL `https://...`.
3. Configurez les enregistrements DNS chez votre registrar (ou via Pull Request `is-a.dev`) puis activez **Enforce HTTPS** dans **Settings → Pages**.

## Structure des fichiers à éditer

Vous n’avez **pas** besoin de toucher aux composants React pour mettre à jour le contenu :

| Fichier | Rôle |
| :--- | :--- |
| `src/data/site.ts` | Identité, monogramme, emails, liens sociaux, chemins PDF CV, `siteUrl`, textes FR/EN |
| `src/data/projects.ts` | Catalogue (12 projets), études de cas bilingues, `featured` et `demoId` |
| `src/data/research.ts` | Étude principale `#research`, barres comparatives, liens secondaires et axes |
| `src/data/career.ts` | Expériences, formation, distinctions et compétences |
| `src/data/notes.ts` | Articles du Carnet d’ingénierie (`/blog` et `/en/blog`) |
| `src/app/globals.css` | Couleurs (`:root`), police (`--font-editorial`), espacements et impression `/cv` |
| `cv-src/CV_Prosper_Sogbedji_*.tex` | Sources LaTeX des CV PDF généralistes FR et EN (1 page A4) |

## Recompiler les CV PDF (LaTeX)

```bash
pdflatex -interaction=nonstopmode -output-directory=cv-src cv-src/CV_Prosper_Sogbedji_FR.tex
pdflatex -interaction=nonstopmode -output-directory=cv-src cv-src/CV_Prosper_Sogbedji_EN.tex
# Puis copier les PDF compilés vers public/CV_Prosper_Sogbedji_FR.pdf, _EN.pdf et CV_Prosper_Sogbedji.pdf
```

## Commandes utiles

```bash
npm run dev       # Serveur de développement (http://localhost:3000)
npm run typecheck # Vérification TypeScript
npm run build     # Export statique vers ./out/
```
