# Muhammad Usman Yousaf — Portfolio

A premium, light-themed business portfolio for **Muhammad Usman Yousaf**, Business Solution
Consultant (Sage X3 / Sage EM ERP). Built as a modern single-page React application with a
photo-led editorial hero, scroll-driven parallax, smooth inertial scrolling and refined
typography.

## Stack
- **React 18** + **Vite** — fast dev server and optimised production build.
- **Framer Motion** — the choreographed hero (the portrait framed by the name, with
  scroll-driven parallax), intro loader and section reveals.
- **Lenis** — buttery smooth scrolling and smooth anchor navigation.
- Custom cursor, magnetic buttons, scroll-reveal observer, grain texture.
- Fonts: Fraunces (editorial serif) + Inter + JetBrains Mono.

## Run it

```powershell
npm install      # first time only
npm run dev      # http://localhost:5173
```

## Build for production

```powershell
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Project structure
```
src/
  data.js            All content (edit text here)
  App.jsx            Page composition
  components/        Navbar, Cursor, Loader, Marquee, Footer, Magnetic
  sections/          Hero, About, Expertise, Experience, Services, Foundations, Contact
  hooks/             useLenis (smooth scroll), useReveal (scroll animations)
  styles/            index.css (design tokens), components.css
public/
  portrait.jpeg      Profile photo used in the About card
```

## Customise
- **Text / content** → edit `src/data.js` (single source of truth).
- **Colours / theme** → CSS variables in `src/styles/index.css` (`:root`).
- **Photo** → replace `public/portrait.jpeg`.

## Deploy (free)
Run `npm run build`, then drag the `dist/` folder onto **Netlify Drop**
(app.netlify.com/drop), or connect the repo to **Vercel / Netlify / GitHub Pages**
with build command `npm run build` and output directory `dist`.
