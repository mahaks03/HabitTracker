# HabitFlow — React Habit Tracker

A responsive, streak-based habit tracker built with React, Vite and React Router. Habit data and the demo profile persist in browser LocalStorage.

## Features
- Create, edit, archive, restore and delete habits.
- Daily or selected-weekday schedules with emoji and color choices.
- Today checklist, completion progress and all-done celebration.
- Current and best streak calculation. Unscheduled days are skipped; a missed scheduled day breaks a streak.
- 7-day habit history with completed / missed / not-scheduled states.
- 7-day and 30-day completion statistics with visual bars.
- Daily quote fetched from the keyless DummyJSON Quotes API, including loading skeleton and fallback error state.
- Fake name-only login and protected application routes.
- Responsive layout and light/dark mode.
- LocalStorage persistence and a custom `useLocalStorage` hook.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. Production build: `npm run build`.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add a rewrite so React Router routes resolve to `index.html` (included in `vercel.json`).

## Component tree
```text
main.jsx
└── BrowserRouter
    ├── AuthProvider
    └── HabitProvider
        └── App
            ├── /login → Login
            └── ProtectedRoute
                └── AppLayout (shared sidebar + topbar + Outlet)
                    ├── Today
                    │   └── HabitCard, Card, PageHeader, EmptyState
                    ├── My Habits
                    │   └── Card, Badge, Modal, EmptyState
                    ├── Add/Edit Habit
                    │   └── FormField, PageHeader
                    ├── Habit Details (/habits/:id)
                    │   └── Card, StatBox
                    ├── Statistics
                    │   └── Card, StatBox, ProgressBar, EmptyState
                    └── Settings
                        └── Card, Modal
```

## State and architecture
- `HabitContext` owns shared habit state and CRUD/check-in actions.
- `AuthContext` owns the demo login state.
- `useLocalStorage` is the custom persistence hook.
- `useStreak` contains date-aware current/best streak and completion-rate logic.
- `Today` uses `useEffect` for the quote API and handles loading, success and error states.
- `Stats` uses `useMemo` to derive report data from the selected period and habit data.
- `HabitForm` demonstrates lifted form state passed into reusable field components.

## Routes
| Route | Purpose |
|---|---|
| `/login` | Demo login |
| `/` | Today (protected) |
| `/habits` | Active and archived habits |
| `/habits/new` | Create habit |
| `/habits/:id` | Dynamic habit details |
| `/habits/:id/edit` | Edit habit |
| `/stats` | Statistics |
| `/settings` | Appearance and data settings |

## Git workflow / assignment checklist
Git history, branches and a merged PR must be created in your own GitHub account; they cannot be truthfully pre-created inside a downloaded ZIP. Suggested meaningful commits:
1. `chore: scaffold Vite React app`
2. `feat: add auth and habit contexts`
3. `feat: persist app state in local storage`
4. `feat: implement habit CRUD and schedules`
5. `feat: add streak calculation logic`
6. `feat: build daily habit checklist`
7. `feat: add quote API loading and fallback`
8. `feat: add statistics and weekly history`
9. `feat: add responsive layout and dark mode`
10. `docs: add setup and architecture README`

Suggested branch workflow:
```bash
git checkout -b feature/stats-and-streaks
# make changes and commit
git push -u origin feature/stats-and-streaks
```
Open a Pull Request on GitHub and merge it into `main`. Create a second branch such as `feature/polish` for another focused change. Add your deployed Vercel URL and screenshots to this README after deployment.

## Screenshots
Add screenshots from your running app here before submission.
