# Augustine Adimora — Portfolio

React + Vite + Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build in /dist
```

## Edit content

Almost everything is in **`src/data.js`**: your profile, stats, projects and their app links, experience, skills and about text.

- Add a project: copy one object in the `projects` array and change it. `status: 'soon'` shows a "Pre-launch" tag.
- Replace your photo or CV: drop the new file in `public/` with the same name (`augustine.jpg`, `Augustine-Adimora-CV.pdf`).
- Colours and font: `src/index.css` (`@theme` block).

## Structure

```
src/
  data.js                 ← content
  App.jsx                 ← page order
  components/
    Header.jsx            ← nav + light/dark toggle
    Hero.jsx              ← headline, photo, stats, client strip
    Work.jsx              ← Payfixy role, project grid with filters, earlier work
    Sections.jsx          ← experience, skills/about, contact, footer
    ui.jsx                ← shared bits (Container, Button, useClock)
```

## Deploy

**Vercel:** import the GitHub repo. It detects Vite on its own: build `npm run build`, output `dist`.
**Netlify:** same settings: build command `npm run build`, publish directory `dist`.
