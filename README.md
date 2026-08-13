# Osanda Portfolio

A dark-themed personal portfolio for an AI/ML engineering internship applicant. Built with React, Vite, CSS Modules, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customize Placeholders

All placeholder strings live in **`src/data/placeholders.js`**. Search the project for `[` to find every replaceable value:

| Placeholder | Replace with |
|---|---|
| `[LAST_NAME]` | Your surname |
| `[YOUR_EMAIL]` | Your email address |
| `[GITHUB_PROFILE_URL]` | GitHub profile URL |
| `[GITHUB_PROJECT_URL]` | Per-project GitHub repo URL |
| `[LINKEDIN_URL]` | LinkedIn profile URL |
| `[CERT_VERIFY_URL]` | Coursera credential verify URL |
| `[CV_DOWNLOAD_URL]` | Path or URL to your CV PDF |

Also update `index.html` title if needed.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # Hero, About, Skills, Projects, etc.
├── data/           # Content & placeholders
├── hooks/          # Intersection Observer, active section
└── styles/         # Global CSS variables & resets
```
