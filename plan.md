# ProChef Project Plan

## Goal

Provide a responsive recipe discovery site where visitors can browse featured
meals and cuisines, search for dishes, and open recipe instructions.

## User workflow

1. The application starts in `food_Recipe/src/main.jsx` and renders the app
   shell in `food_Recipe/src/App.jsx`.
2. The navbar provides the home link and recipe search. A submitted query opens
   `/search?query=...`.
3. The cuisine bar opens `/cuisine/:area`. The cuisine view maps the display
   names Indian and American to the API's `India` and `United States` areas.
4. The home page shows a featured recipe slider and a trending-meal slider.
   Recipe cards link to `/recipe/:id`.
5. Search first requests an exact/partial meal-name match. If there are no
   results, it ranks nearby meal names from the first-letter results, the
   Indian and American cuisine lists, and local Indian recipe data.
6. Recipe detail pages load API recipes by ID. Local Indian recipes use the
   same meal shape and render without an API lookup.
7. The footer provides links back home and to the Indian and American cuisine
   pages.

## Project phases

### 1. Application foundation - Complete

- React and Vite application with Tailwind CSS.
- Browser routes for home, search, cuisine, and recipe detail pages.
- Shared `useFetch` hook for API loading and error states.

### 2. Recipe discovery - Complete

- TheMealDB integration for search, cuisine filtering, recipe lookup, and
  featured/trending sliders.
- Reusable recipe cards linking to details.
- Cuisine navigation across the header.

### 3. Indian and American recipe coverage - Complete

- Map user-facing cuisine names to the API's supported area names.
- Supplement the API's Indian results with eight local recipes, each with
  ingredients and instructions.
- Limit the American cuisine page to 30 results and show up to 30 Indian/API
  plus local results.
- Use a branded placeholder when a local recipe has no photo.

### 4. Search and recipe details - Complete

- Submit a query from the navbar and show matching meals.
- Offer nearby dish-name suggestions when the API returns no exact matches.
- Show ingredients and bullet-style cooking instructions on recipe detail
  pages.

### 5. Shared layout and project documentation - Complete

- Add a site footer with internal navigation and keep it at the bottom of
  short pages.
- Keep `logs.md` current with dated changes and validation results.
- Keep this file aligned with the actual application workflow and project
  status.

### 6. Follow-up improvements - Planned

- Implement the currently empty category-selection section or remove it if it
  is not part of the desired product.
- Make recipe search available at small screen widths; the current navbar form
  is hidden on small screens.
- Add automated tests for cuisine-area mapping, local recipe records, and
  nearest-match ranking.
- Consider API caching or a clearer offline state if TheMealDB is unavailable.
- Review the finished site at mobile and desktop sizes and prepare a deployment
  checklist.

## Development and validation

Run commands from the repository root:

```powershell
npm --prefix food_Recipe install
npm --prefix food_Recipe run dev
npm --prefix food_Recipe run lint
npm --prefix food_Recipe run build
npm --prefix food_Recipe run preview
```

The app depends on TheMealDB for most recipe data, so cuisine counts and
available API results can change independently of this repository. Local
Indian additions remain available through `food_Recipe/src/data/localMeals.js`.
