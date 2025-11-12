# Portfolio — Ritik Kumar Verma

A personal portfolio built with Next.js (App Router), React and Tailwind CSS showcasing projects, skills and contact form.

## Quick start

Install and run the dev server:

```sh
npm install
npm run dev
```

See scripts in [package.json](package.json).

## Technologies

- Framework: Next.js (App Router) — see [app/page.js](app/page.js) and [`Home`](app/page.js)
- UI: React 19, Tailwind CSS — see [tailwind.config.js](tailwind.config.js) and [app/globals.css](app/globals.css)
- Animations: motion (used via `motion/react`) and framer-motion in some components — see components (e.g. [`Header`](components/Header.jsx))
- Icons: react-icons — used across UI components
- Build tooling: PostCSS, Autoprefixer — see [postcss.config.js](postcss.config.js) and [postcss.config.mjs](postcss.config.mjs)
- Assets and static images managed from [assets/assets.js](assets/assets.js)
- Fonts: next/font usage in [app/layout.js](app/layout.js) (exports [`metadata`](app/layout.js))

Dependencies and devDependencies are listed in [package.json](package.json).

## Project overview

This is a single-page portfolio app composed of React components mounted by the App Router. The main page is implemented in [app/page.js](app/page.js) which renders the main sections and manages theme state (`isDarkMode`).

Key exported data and modules:
- UI assets and data: [`assets`](assets/assets.js), [`workData`](assets/assets.js), [`workData2`](assets/assets.js), [`serviceData`](assets/assets.js), [`infoList`](assets/assets.js), [`toolsData`](assets/assets.js), [`skillsData`](assets/assets.js) — see [assets/assets.js](assets/assets.js).

## Directory structure (important files)

- Root
  - [package.json](package.json)
  - [next.config.mjs](next.config.mjs)
  - [tailwind.config.js](tailwind.config.js)
  - [postcss.config.js](postcss.config.js)
  - [postcss.config.mjs](postcss.config.mjs)
  - [jsconfig.json](jsconfig.json)
  - [.gitignore](.gitignore)

- App (Next.js App Router)
  - [app/layout.js](app/layout.js) — root layout, fonts and global metadata (`metadata`)
  - [app/globals.css](app/globals.css) — Tailwind imports and global font
  - [app/page.js](app/page.js) — entry page, exports [`Home`](app/page.js) and controls dark mode

- Components
  - [`Header`](components/Header.jsx) — hero/profile section ([components/Header.jsx](components/Header.jsx))
  - [`Navbar`](components/Navbar.jsx) — top navigation and mobile side menu ([components/Navbar.jsx](components/Navbar.jsx))
  - [`About`](components/About.jsx) — about section and tools list ([components/About.jsx](components/About.jsx))
  - [`Skill`](components/Skill.jsx) — skills list using motion ([components/Skill.jsx](components/Skill.jsx))
  - [`Projects`](components/Projects.jsx) — primary project cards ([components/Projects.jsx](components/Projects.jsx))
  - [`Project2`](components/Project2.jsx) — alternate project layout ([components/Project2.jsx](components/Project2.jsx))
  - [`Work`](components/Work.jsx) — grid-based portfolio (commented out in main page) ([components/Work.jsx](components/Work.jsx))
  - [`Services`](components/Services.jsx) — offered services cards ([components/Services.jsx](components/Services.jsx))
  - [`Contact`](components/Contact.jsx) — contact form that POSTs to Web3Forms ([components/Contact.jsx](components/Contact.jsx))
  - [`Footer`](components/Footer.jsx) — footer and contact links ([components/Footer.jsx](components/Footer.jsx))

- Assets
  - [assets/assets.js](assets/assets.js) — central export of images and data arrays used across components
  - Static images referenced from `public/` and via asset imports in [assets/assets.js](assets/assets.js)

## How dark mode works

Dark mode is controlled in the `Home` component ([app/page.js](app/page.js)) via `isDarkMode` state. The state:
- Initializes from `localStorage.theme` or OS preference.
- Toggles the document `classList` to add/remove `dark`.
- Many components switch visuals based on `isDarkMode` and the shared [`assets`](assets/assets.js) icons.

## Contact form

The contact form in [`Contact`](components/Contact.jsx) sends form data to Web3Forms. The submit handler includes an `access_key` and reads the API response to set a result message.

## Notes & recommendations

- Next.js version is 16 (see [package.json](package.json)). Validate compatibility of third-party libs if upgrading.
- Tailwind is configured to scan app, pages, components and styles in [tailwind.config.js](tailwind.config.js).
- Fonts are loaded via `next/font` in [app/layout.js](app/layout.js).
- Static images used via Next/Image expect proper configuration; verify any external image domains if needed in [next.config.mjs](next.config.mjs).
- If you want the `Work` section back on the main page, uncomment the `<Work />` usage in [app/page.js](app/page.js).

## Where to edit

- Page composition and theme: [app/page.js](app/page.js)
- Global layout + fonts: [app/layout.js](app/layout.js)
- Styles: [app/globals.css](app/globals.css) and [tailwind.config.js](tailwind.config.js)
- Content & assets: [assets/assets.js](assets/assets.js)
- Components: see component files in [components/](components)

---

