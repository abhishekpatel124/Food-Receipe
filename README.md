# ProChef - Food Recipe Discovery

ProChef is a React web app for browsing meals, searching for recipes, and
viewing ingredients and cooking instructions. Recipe data is provided by
[TheMealDB](https://www.themealdb.com/), with additional local Indian recipes.

## Features

- Browse featured and trending meals on the home page.
- Browse recipes by cuisine, including Indian and American dishes.
- Search by dish name and see nearby suggestions when an exact search has no
  results.
- Open a recipe to view its ingredients and step-by-step instructions.
- Use the site footer and dashboard links to navigate around the app.
- View local recipe cards with a branded placeholder when no image is
  available.

The Indian cuisine page combines TheMealDB results with eight local recipes:
Butter Chicken, Chicken Tikka Masala, Palak Paneer, Chana Masala, Aloo Gobi,
Vegetable Samosa, Masala Dosa, and Vegetable Biryani. The American page displays
up to 30 API results. Counts can change as TheMealDB's data changes.

## Requirements

- Git
- Node.js `^20.19.0` or `>=22.12.0`
- npm (included with Node.js)
- An internet connection for TheMealDB recipe data

No API key or global Vite installation is required.

## Copy and run the project

Clone the repository:

```sh
git clone https://github.com/abhishekpatel124/Food-Receipe.git
```

Open the app directory. In Windows PowerShell:

```powershell
cd .\Food-Receipe\food_Recipe
```

On macOS or Linux:

```sh
cd Food-Receipe/food_Recipe
```

Install the exact dependencies from the lockfile and start the development
server:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project scripts

Run these commands from `food_Recipe/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run lint` | Run Oxlint on the app source. |
| `npm run build` | Create the production build in `food_Recipe/dist/`. |
| `npm run preview` | Preview the production build locally; run `npm run build` first. |

## How the app works

1. `src/main.jsx` mounts the React app.
2. `src/App.jsx` sets up the shared navbar, cuisine navigation, page routes,
   and footer.
3. The navbar sends submitted searches to `/search?query=...`.
4. Cuisine links open `/cuisine/:area`. The app maps the display names Indian
   and American to TheMealDB's `India` and `United States` areas.
5. Search and cuisine pages render reusable recipe cards. Search tries the
   requested dish first and ranks nearby dish names if there are no exact
   results.
6. Recipe cards open `/recipe/:id`. API recipes load through TheMealDB; local
   Indian recipes use the data in `src/data/localMeals.js`.
7. The recipe detail view displays ingredients and bullet-style instructions.

The shared `src/components/useFetch.js` hook handles API loading and error
states. The app uses TheMealDB's public API at
`https://www.themealdb.com/api/json/v1/1/`.

## Project layout

```text
food_Recipe/
  src/
    components/       App views, navigation, cards, sliders, and footer
    data/localMeals.js Local Indian recipe records
    App.jsx           App shell and routes
    main.jsx          React entry point
    index.css         Tailwind and slider styles
  package.json        Dependencies and npm scripts
  package-lock.json   Reproducible dependency versions
logs.md               Change history
plan.md               Project workflow and roadmap
```

For project changes and validation history, see [logs.md](./logs.md). For the
full workflow and planned follow-up work, see [plan.md](./plan.md).

## Troubleshooting

- If Vite reports an unsupported Node version, install Node.js `^20.19.0` or
  `>=22.12.0`, then reopen the terminal.
- If recipe lists are empty or show an error, check the internet connection
  and retry; most recipes come from TheMealDB.
- Run `npm ci` from `food_Recipe/`, not the repository root.
