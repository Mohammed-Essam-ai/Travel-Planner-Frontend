# TripMate V2 – Travel Planner (React)

A new version of the Travel Planner front end, built from the **TripMate V2 reference image (8 screens)** and the
**Travel Planner API documentation**.

**Stack (only):** React · React Router DOM · Tailwind CSS (+ Vite as the build tool).
Native `fetch`, inline-SVG icons, own toast – no UI, icon, state or HTTP libraries.

## Setup

```bash
cp .env.example .env      # API base URLs default to the production services
npm install
npm run dev               # http://localhost:5173
npm run build             # production build in dist/
npm run preview
```

* **Development:** Vite proxies `/api/*` to `VITE_API_BASE_URL` and `/chat-api/*` to `VITE_CHAT_API_BASE_URL`, avoiding browser CORS during development.
* **Production build:** calls both configured services directly – each backend must allow your site's origin (CORS).
* Restart `npm run dev` after changing `.env`.

## Screens → routes

| Reference screen | Route |
|---|---|
| 1 Login / Register (tabbed card) | `/login`, `/register` |
| 2 Home dashboard | `/` |
| 3 Explore | `/explore` (+ `/places/:id`) |
| 4 Plan a Trip | `/plan` |
| 5 Recommended destinations | `/recommendations` |
| 6 Trip details / plan | `/recommendations/:index` (unsaved) · `/trips/:id` (saved) |
| 7 Tour guides | `/guides` |
| 8 AI assistant | `/assistant` |
| *(in sidebar, no screenshot)* My Trips · Favorites · Settings | `/trips` · `/favorites` · `/settings` |

## API usage

| UI | Endpoint | Auth |
|---|---|---|
| Login | `POST /users/token/` → `GET /users/me/` | – / JWT |
| Register (with role) | `POST /users/register/` | – |
| Token refresh (automatic on 401) | `POST /users/token/refresh/` | – |
| Explore list, pagination, interest filter | `GET /places/?interest&page&page_size` | – |
| Popular destinations | `GET /places/top/`, falling back to `GET /places/` sorted by rating (the docs say `/places/top/` is defective) | – |
| Place details | `GET /places/{id}` | – |
| Interest chips / tiles | `GET /interests/` | – |
| Country select | `GET /countries/` | – |
| Hearts, Favorites | `GET /favourites/`, `POST/DELETE /favourites/{place_id}/` | JWT |
| Plan → recommendations | `POST /recommendations/` `{country, interests[], transportation, budget_level, trip_type, days}`; visibly falls back to Trip AI `POST /api/recommend-places` on server failure | – |
| Selected itinerary + total cost | `POST /make-trip/` `{tour_guide_id, days: [{day, place_ids[]}]}` | – |
| Guide profiles | `GET /users/tour-guides/` | – |
| Saved trips | `POST /save-trip/`, `GET /get-trips/`, `GET /get-trip/{trip_id}/` | JWT |
| AI Assistant chat | `POST /api/chat` on the separate chatbot service `{message, history?}` → `{reply, ...}` | – |
| Settings | `PATCH /users/user/update/`, `/users/update-traveler-profile/`, `/users/update-tour-guide-profile/` | JWT |

The chatbot and backup recommender share `VITE_CHAT_API_BASE_URL`; its default is the Azure App Service used by the Trip AI chatbot repository. The fallback adapts its place records into the planner format and preserves attraction IDs for `POST /make-trip/`.

Not used: `GET /` (health), `GET /options/` (documented as broken; the form's fixed choices are in `constants/trip.js`).
Public endpoints never send the token. Protected ones send `Authorization: Bearer <access>`; on 401 the client refreshes once and retries;
if the refresh token is rejected the session is cleared and the user is sent to `/login`.

## Where the API can't support the UI (nothing is faked)

| Reference feature | What the app does |
|---|---|
| Trips (save, list, edit, delete) | `GET /get-trips/` and `GET /get-trip/{id}/` load server-saved trips; `POST /make-trip/` calculates the final itinerary. New saves remain local because the documented `POST /save-trip/` currently fails for valid requests; edits/deletes are local-only. |
| Tour Guides directory | Profiles load from `GET /users/tour-guides/`; filters and trip selection remain disabled because the response omits guide IDs. |
| AI Assistant chat | Sends messages and the last four conversation turns to the separate chatbot API. Conversation history remains in the current page session; shortcut chips still open the planner with presets. |
| Match %, "Best match", weather & packing, trip dates, place prices/review counts, "trips planned" counts | Not returned by an endpoint → **omitted**, never invented. |
| Explore search | No search parameter → filters the loaded page only (the UI says so). |
| Login by email | The token endpoint takes a **username** → field is labelled "Username". |
| Google / Apple sign-in, Forgot password | No endpoints → toast explaining it isn't available. |

## Design system (sampled from the reference)

Midnight `#12286e` · Nile Blue `#2450c8` · Indigo `#3b33c9` · Desert Sand `#e8a33d` · Verified Teal `#0b7a68` · Mist `#eef2fc`.
Fonts: Plus Jakarta Sans (headings), Inter (body), Noto Sans Arabic. Tokens live in `tailwind.config.js`.
Backgrounds differ on purpose: auth gradient (`.bg-auth`), app content (`.bg-app`), dark sidebar (`.bg-sidebar`), and the illustrated Plan hero.
The reference uses flat illustrations instead of photos, so `PlaceImage` shows the API `image_url` and falls back to an illustration.

## Structure

```
src/
  components/ common · layout · navigation · forms · cards · icons · art
  pages/      Auth · Dashboard · Explore · PlaceDetails · TripPlanner · Recommendations · TripDetails · MyTrips
              TourGuides · Assistant · SavedPlaces · Profile · NotFound
  layouts/    AuthLayout · AppLayout          routes/  GuestRoute · ProtectedRoute
  services/   api/client.js (fetch, JWT, refresh, errors) · ai/tripAiClient.js · auth · users · places · reference · favourites · recommendations · trips · assistant
  context/    Toast · Auth · ReferenceData (countries, interests) · Favorites · Trips · Recommendations  (+ AppProviders)
  hooks/      useAuth/useToast/… (context consumers) · useAsync · usePlaces · useAssistantChat · useDebouncedValue
  utils/ constants/ assets/styles/
```

Global state is limited to what several screens share (session, favourites, trips, latest recommendations, reference lists, toasts);
everything else is local component state. Pages never call `fetch` or services directly – they use hooks.

## Assumptions to confirm with the backend team

1. `POST /recommendations/` returns `{days, count, itinerary: [{day, places: [...] }]}`. The app preserves each `place_id` and its day for `POST /make-trip/`.
2. Requests follow the documented fields: recommendations include `country`, `interests`, `transportation`, `budget_level`, `trip_type`, and `days`. Interests use the exact stored codes from `GET /interests/`; finalization includes `tour_guide_id` and selected `place_ids` grouped by day.
3. `tour_guide_id` is sent as `null` because the current UI has no guide-selection flow.
4. `POST /make-trip/` returns detailed cost fields; the trip screen currently displays the total.
