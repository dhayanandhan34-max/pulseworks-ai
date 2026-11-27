# PulseWorks-AI

React + Vite + Tailwind CSS + shadcn/ui-style components, React Hook Form + Zod, React Router DOM, Axios.

## Run it
```bash
npm install
npm run dev      # opens http://localhost:5173
```

## Push to GitHub (Task 1)
```bash
git init
git add .
git commit -m "Initial PulseWorks-AI project structure"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
Later tasks: commit and push after each one (`git add . && git commit -m "Task N: ..." && git push`).

## Where each task lives
| Task | Files |
|---|---|
| 1 System Banner | `src/components/SystemBanner.jsx` (used in `layouts/AppLayout.jsx`), `.gitignore` |
| 2 Landing / Login / Register | `pages/Landing.jsx`, `pages/Login.jsx`, `pages/Register.jsx`, `components/ui/*` |
| 3 + 4 Create Task form (RHF + Zod) | `pages/CreateTask.jsx` — open DevTools Console to see submitted data |
| 5 Routing | `App.jsx`, `layouts/*` |
| 6 Axios + Mock API | `api/client.js`, `api/useFetch.js`, `pages/Dashboard.jsx`, `pages/Team.jsx` |

Images are in `src/assets/` (`hero.svg` on the landing page, `auth.svg` on login/register). Swap them for your own files with the same names.
