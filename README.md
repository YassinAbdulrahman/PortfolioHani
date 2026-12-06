# Hani Alduais Portfolio

A small bilingual personal portfolio built with React, JavaScript, and SCSS.

## Project structure

```text
src/
├── assets/          # Site images, including the hero portrait
├── components/      # One React component per page section
├── data/            # English and Arabic portfolio content
├── styles/          # SCSS variables and global component styles
├── App.jsx          # Language state and page composition
└── main.jsx         # React entry point
```

## Update content

- Edit `src/data/portfolioData.js` for profile details, skills, experience, and English/Arabic wording.
- Replace `src/assets/PhotoHani.jpeg` to change the hero portrait. Keep the same filename, or update its import in `src/components/Hero.jsx`.
- Edit `src/styles/_variables.scss` to adjust the color palette or layout constants.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run build` to create a production build.

## Deployment note

The project includes `vite.config.js`, which enables the React JSX runtime required by Vercel. After code changes, redeploy from Vercel or push the changes to the connected repository.
