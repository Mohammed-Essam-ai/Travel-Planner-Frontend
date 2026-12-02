# TripMate – React Travel Planner

Responsive travel planner built from the "Trip AI" Figma file and wired to the
Travel Planner REST API.
Stack: React 19 · Vite · JavaScript (JSX) · Tailwind CSS 3 · React Router DOM · Lucide React.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## API configuration

Base URL: `https://travel-planner-backend-production-50620c95.up.railway.app`

* **Development:** the app calls `/api/*` and Vite proxies it to the backend (no CORS issues).
* **Production build:** calls the Railway URL directly, so the backend must allow your
  site's origin via CORS.
* Override with `VITE_API_URL` (see `.env.example`).

Auth is JWT: tokens are stored in `localStorage` ("Remember me") or `sessionStorage`,
sent as `Authorization: Bearer …`, and refreshed automatically via
`/users/token/refresh/` on a 401.

## Endpoints used

| UI | Endpoint |
|---|---|
| Register / Login | `POST /users/register/`, `POST /users/token/` |
| Settings | `PUT /users/user/update/`, `GET/PUT /users/profile/` |
| Home, Explore | `GET /places/top` |
| Destination details | `GET /places/{id}` |
| Plan a trip → results | `POST /recommendations/` |
| Favourites | `GET /favourites/`, `POST/DELETE /favourites/{place_id}/` |
| Form option lists | `GET /options/` (falls back to built-in lists if it errors) |

### Screens and flow

`/plan` → `POST /recommendations/` → **Top Destinations** (`/recommendations`, no sidebar) →
**View full plan** = Figma pg 2 "Your Trip" (`/recommendations/:index`) → **Save Trip** stores it in
My Trips → `/trips/:id` shows the same pg 2 layout for a saved trip.
Day photos on pg 2 come from the plan's `selected_places[].image_url`. The API returns only a total
cost, so the cost breakdown card is an approximate split (58/29/6.5/6.5 %, the Figma proportions).

### Plan a Trip (`/plan`)

Follows the "TripMate – Plan a trip" frame: floating sidebar, heading over the scenic photo
(`src/assets/images/plan-bg.jpg`, built from the design image) and the Your Travel Preferences card.
Trip Duration is not shown because the recommendations API has no such field; a Country field was added
because the API requires it. "+ More" reveals the remaining interests; the optional budget defaults to Medium.

### Planner form = request template

`country`, `interests` (one), `transportation`, `budget_level`, `trip_type`.
Duration, travellers, dates and departure city were removed because the API doesn't accept them
(the plan's `duration_days` comes back in the response).

### Known backend limitations the UI works around

* No endpoint lists places, so Explore shows `/places/top`; those entries have no `id`, so they
  can't be favourited or opened. Places from recommendations (which have `place_id`) can.
* No trips endpoints: "Save as trip" stores the recommended plan in `localStorage`.
* `/options/` and `PUT /users/profile/` are documented as broken; errors are handled gracefully.
* Login returns only tokens, so the email is unknown until you set it in Settings.

## Structure

```
src/
  components/ common, navbar, sidebar, destinations, trips, itinerary, forms
  pages/      one file per route
  layouts/    MainLayout (sidebar), AuthLayout
  services/   apiClient + one service per API section
  hooks/      useAuth, useFavorites, useOptions, useTrips
  data/       optionDefaults (fallback lists only)
  utils/      tokens, storage, places, trip, download
```
