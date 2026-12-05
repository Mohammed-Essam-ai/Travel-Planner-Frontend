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
| Country select (planner) | `GET /countries/` → `{ "countries": [...] }` (falls back to Egypt if it errors) |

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

## Architecture

```
src/
  contexts/    global state (Provider components) – AppProviders.jsx wires them in order
                 Toast → Auth → User → Options → Favorites → Trips → Recommendations
  hooks/       thin consumers: useAuth, useUser, useOptions, useFavorites, useTrips,
               useRecommendations, useToast  +  useAsync / usePlaces (data loading)
  services/    API calls only (apiClient + one file per backend section) – no React
  layouts/     AuthLayout · MainLayout · FocusLayout · PlanLayout (all use <Outlet/>)
  components/  common (PageContainer, PageHeader, AsyncContent, Logo…), navbar (Navbar, UserMenu),
               sidebar (Sidebar: "panel" / "floating"), footer, routing (ProtectedRoute, GuestRoute),
               destinations, trips, itinerary, forms
  pages/       one file per route – compose hooks + components, never call services directly
  data/        navigation config, option fallbacks
  utils/       tokens (JWT store with subscribe), storage, places, trip, download
```

### What lives in global context (and what doesn't)

| Context | Holds |
|---|---|
| `AuthContext` | signed-in user, access token, `isAuthenticated`, `loading`/`error` of sign-in/up, `signIn/signUp/signOut` |
| `UserContext` | username/email/initial, lazily-loaded profile (bio, phone), `updateAccount`, `saveProfile` |
| `OptionsContext` | form option lists from `/options/` (with fallbacks) |
| `FavoritesContext` | favourites list + `toggle` (API-backed) |
| `TripsContext` | saved trips shared by Home / My Trips / Recommendations / trip pages |
| `RecommendationsContext` | latest generated plans (+ `generate`, loading, error), kept in sessionStorage |
| `ToastContext` | notifications |

Everything else (form fields, filters, open/closed menus, per-page fetches) stays in local state.

### Routing

`GuestRoute` (login/register) and `ProtectedRoute` (everything else) are layout routes wrapping the four
layouts, so no layout repeats an auth check. Signing out, or a rejected refresh token, clears the token
store, which `AuthContext` observes – the app then redirects to `/login` automatically.


