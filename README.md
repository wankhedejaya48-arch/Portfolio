# Jaya Wankhede — Creative Portfolio

Personalized React + Vite + TypeScript portfolio with cinematic opening, interactive Canvas 3D, independent hash-routed pages, project showcase, interactive skill galaxy, credential coverflow, expanded milestone timeline and animated eclipse light/dark themes. No database or paid services required.

## Run locally (Windows)

Extract the ZIP to a new folder, then open its inner **Jaya-Portfolio** folder in VS Code (the one containing package.json). Open Terminal > New Terminal and run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the Local URL Vite prints. The first visit plays the intro for about 4.6 seconds, unless reduced motion is enabled. Use Ctrl+C to stop the server. For macOS/Linux use npm instead of npm.cmd.

## Build

```powershell
npm.cmd run build
npm.cmd run preview
```

The production output is dist/. Serve it using a web server; do not double-click index.html.

## Contents and editing

- src/components/ — individual page layouts and navigation
- src/data/projects.js — five projects; four real CampusFlow screenshots; other project visuals are clearly labeled illustrative concepts
- src/data/credentials.js — 16 course completion certificates, one internship certificate and one quiz recognition (18 documents)
- src/data/skills.js — skills and learning status
- src/data/dialogs.js and public/resume/ — resume and contact actions; phone number permanently redacted from the supplied PDF
- src/engine/ — navigation, theme, animation, 3D scene, terminal, search and galleries
- src/styles/portfolio.css — theme and layout
- src/styles/refinement.css — final seamless homepage, zigzag projects, interactive carousel, skill explorer and journey layouts
- public/images/ — optimized, shareable credential images and CampusFlow screenshots

The public contact form opens an email draft in the visitor's email application. It does not send messages or collect/store personal data. No API keys are required.

## Review before publishing

- Confirm all certificates and the portfolio resume are acceptable to share publicly; the resume retains the supplied academic information, with phone removed.
- Confirm individual roles on TriageFlow and RescueNet; the site currently describes both as team prototypes without inventing an individual contribution.
- The supplied RescueNet_SIH repository was empty when checked; the populated RescueNet repository is used instead.
- CampusFlow screenshots contain sample interface data; account names were obscured for privacy. No actual adoption numbers are claimed.
- Other projects use explicitly illustrative artwork until actual screenshots are available.

## Verification

TypeScript and Vite production builds passed. All 18 credential images and four CampusFlow screenshot files exist. The revised desktop browser checks covered project zigzag layout and filtering, showcase, skill evidence links, certificate carousel search/filter/navigation and document modal, journey expansion, light mode and seamless homepage. The eclipse edition adds cursor trails, live parallax navigation previews, glowing coverflow, animated certificate reveal and direct HTML/Data Visualization skill shortcuts. JavaScript is no longer a listed skill; its actual course certificates are preserved. Skill graphics use styled technology marks rather than external brand logos. Mobile breakpoints are included, but physical-device testing and deployment remain pending.

## Hosting

Use a new GitHub repository and any static Vite-compatible host (e.g., GitHub Pages or Vercel). Install command: npm ci. Build command: npm run build. Output directory: dist. Hash routing works on static hosting without rewrites. No public deployment or GitHub push has been made.
