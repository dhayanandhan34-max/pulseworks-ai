# PulseWorks

Simple task tracking for small teams. (Submitted task data is also printed in the browser console, press F12, for the assignment.)

React + Vite + Tailwind CSS + shadcn/ui-style components, React Hook Form + Zod, React Router DOM, Axios.

## Run it
1. **MongoDB Atlas**: create a free cluster. Under *Database Access* add a user, under *Network Access* add IP `0.0.0.0/0`, then *Connect -> Drivers* and copy the connection string.
2. **Cloudinary** (photo upload): sign up free at cloudinary.com. On the dashboard copy the *Cloud name*, *API key* and *API secret*.
3. Copy `.env.example` to `.env` and fill in `MONGO_URI`, `JWT_SECRET` and the three `CLOUDINARY_...` values. MongoDB data is saved in the `pulseworks` database by default; set `MONGO_DB_NAME` in `.env` if you want to use a different Atlas database name.
   Make a secret with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
4. Run:
```bash
npm install
npm start        # website: http://localhost:5173   API: http://localhost:5000
```
The app still works without Cloudinary keys, only picture upload is switched off.

## Security features
| Feature | Where |
|---|---|
| Password hashing (bcrypt, 12 rounds, only the hash is saved) | `server/models/User.js`, `server/routes/auth.js` |
| Login with JWT token (7 days) | `server/middleware/auth.js`, `src/context/AuthContext.jsx` |
| Authorization: admin and member roles | `requireAdmin`, `canModify` in `server/middleware/auth.js` |
| Protected pages | `src/components/ProtectedRoute.jsx` |
| Cloudinary picture upload (profile, team photo, task picture) | `server/utils/cloud.js`, `server/middleware/upload.js`, `src/components/ImagePicker.jsx` |
| Input checks on the server (zod), helmet, login rate limit | `server/validators.js`, `server/index.js`, `server/routes/auth.js` |

## Who can do what
| | Admin | Member |
|---|---|---|
| See tasks and team | yes | yes |
| Add a task | yes | yes |
| Edit or delete a task | any task | only tasks they created |
| Add, edit or delete team people | yes | no |
| Restore sample data, change roles (Accounts page) | yes | no |
| Change own name, photo, password | yes | yes |

The **first account that signs up becomes the admin**. Everyone after that is a member until an admin changes their role.

Data flow: React page -> `src/context/DataContext.jsx` -> `/api/...` (with the login token) -> `server/` (Express + Mongoose) -> MongoDB Atlas. Pictures go from the server to Cloudinary, and only the picture link is saved in MongoDB.

## Push to GitHub (Task 1)
```bash
git init
git add .
git commit -m "Initial PulseWorks project structure"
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
| 3 + 4 Task form (RHF + Zod) | `components/TaskForm.jsx`, `lib/schemas.js`, `pages/CreateTask.jsx` — open DevTools Console to see submitted data |
| CRUD: Tasks | `pages/Tasks.jsx` (read/search/filter/sort/delete/quick status), `CreateTask.jsx`, `EditTask.jsx` |
| CRUD: Employees | `pages/Team.jsx` (add/edit/delete, duplicate-email check, import via Axios) |
| Data store | `server/` (Express + Mongoose models + routes) -> MongoDB Atlas; `context/DataContext.jsx` calls it |
| 5 Routing | `App.jsx`, `layouts/*` |
| 6 Axios + Mock API | `api/client.js`, `api/useFetch.js`, `pages/Dashboard.jsx`, `pages/Team.jsx` |

Images are in `src/assets/` (`hero.svg` on the landing page, `auth.svg` on login/register). Swap them for your own files with the same names.
