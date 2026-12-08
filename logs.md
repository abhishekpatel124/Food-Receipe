# Project Change Log

This file records shipped project changes. Add a dated entry whenever project
behavior, data, or structure changes.

## 2026-12-08 - Footer details and FAQs

- Replaced the footer cuisine navigation links with an About ProChef section,
  recipe-source attribution, and expandable FAQs about search, recipe sources,
  missing images, and account requirements.

## 2026-12-08 - README and onboarding

- Replaced the repository README's incomplete setup notes with the project
  overview, features, workflow, runtime requirements, clone-and-run steps,
  commands, file layout, and troubleshooting guidance.
- Replaced the nested Vite template README with a link to the repository
  instructions.

## 2026-12-08 - Cuisine coverage, search, and footer

- Corrected cuisine API area names: the Indian page requests `India`, and the
  American page requests `United States`.
- Added eight local Indian recipes: Butter Chicken, Chicken Tikka Masala,
  Palak Paneer, Chana Masala, Aloo Gobi, Vegetable Samosa, Masala Dosa, and
  Vegetable Biryani. The cuisine page combines these with API results, giving
  23 Indian dishes with the API response observed during this update. American
  results are capped at 30.
- Added recipe-compatible local data so the new dishes open in the recipe
  detail view, with a designed image placeholder where no photo is available.
- Added nearest-match recipe suggestions when an exact search has no results.
  Suggestions compare names from the initial-letter search, Indian and American
  API lists, and the local Indian recipes.
- Updated the shared fetch hook so a disabled request (no URL) is idle and does
  not report an error.
- Added a site footer with Home, Indian dishes, and American dishes links; made
  the app shell stretch to keep the footer at the bottom of short pages.
- Validation: `npm --prefix food_Recipe run lint` and
  `npm --prefix food_Recipe run build` both passed.

## 2026-12-08 - Search navigation and recipe instructions

- Added a Back to Dashboard link to successful search results.
- Changed recipe instructions to use bullet points without extra numbering and
  remove a leading `>` from instruction text.
- Pushed as commit `f72294d` on `main`.

## Earlier project milestones

- Created the React and Vite application and its navigation and cuisine
  browsing components.
- Added TheMealDB data fetching, recipe sliders, trending recipes, search, and
  recipe detail pages.
- Added regional cuisine browsing and search-result navigation.

## Entry template

For future updates, add a section using this format:

```text
## YYYY-MM-DD - Short change summary

- What changed and where.
- Why the change was made.
- Validation performed and its result.
```
