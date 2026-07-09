# Frontend Design Decisions

## 1. Significant design decisions and tradeoffs

### FingerprintJS + localStorage for visitor identity

On app load, we resolve a stable `visitorId`:
1. Use `localStorage.linkrVid` if present.
2. Otherwise generate via FingerprintJS and persist.
3. Sync to `linkr_vid` cookie so backend redirect requests can carry it.

- **Why**: Improves unique visitor accuracy across sessions on the dashboard origin.
- **Tradeoff**: FingerprintJS only runs on the frontend app. External short-link clicks rely on backend-set cookies on first redirect. Combined approach maximizes accuracy without blocking HTTP 302 redirects.

### Context API over Redux / Zustand

Auth state (token, email, login/logout) lives in `AuthContext`. No global state library.

- **Why**: Only auth is shared globally; page-level state is local. Fewer dependencies, simpler mental model.
- **Tradeoff**: If the app grows complex cross-page state, Context may need refactoring to Zustand or similar.

### Native fetch over axios

All API calls use the built-in `fetch` via a thin `apiRequest` wrapper.

- **Why**: No extra dependency; sufficient for JSON REST calls.
- **Tradeoff**: No built-in interceptors; we handle auth headers and 401 manually.

---

## 2. Heavy traffic and concurrent load

**What holds up**
- Dashboard loads overview + first page of links in parallel.
- Cursor pagination with `IntersectionObserver` avoids loading all links at once.
- Debounced alias check (300ms) reduces API chatter while typing.

**What breaks first**
1. **DOM size** — thousands of link rows without virtualization will slow scroll.
2. **Repeated overview fetches** — no SWR/cache layer; every dashboard visit refetches.
3. **Client-side fingerprint init** — one-time cost on first load.

**Scale further**
- Virtualized table (e.g. `@tanstack/react-virtual`) for large link lists.
- SWR or React Query for cached/stale-while-revalidate data fetching.
- Server Components for static shell where possible.

---

## 3. Async click recording (frontend role)

The frontend does not record redirect clicks directly. Its role:
- Initialize visitor ID early via `useVisitorInit` hook in `AppInit`.
- Sync visitor ID to cookie for backend redirect requests.

Redirect recording is entirely backend async. The dashboard only reads aggregated stats via API.

---

## 4. What I would do differently with another week

1. **React Query** for links list + overview caching and optimistic updates.
2. **Virtualized links table** for large datasets.
3. **Toast notifications** for create/update/copy feedback.
4. **E2E tests** (Playwright) for login → create link → view stats flow.
5. **Dark mode** with Tailwind `dark:` variants.

---

## 5. AI tooling usage

The initial scaffold was generated with AI assistance (Cursor). After the first build, I amended the following areas where the AI defaults were overridden for better maintainability and UX:

1. **react-hook-form + Yup** — Replaced manual `useState` form handling in `LoginForm` and `CreateLinkModal` with `react-hook-form` and `yupResolver`. The AI's separate-state approach worked for v1 but was harder to extend; schema-based validation is more consistent.

2. **Auth route guards** — Added `useGuestOnly` hook and `GuestOnlyPage` so authenticated users visiting `/login` are redirected to `/dashboard`. The AI scaffold only guarded the dashboard side.

3. **`useVisitorInit` hook** — Replaced the `VisitorInit` component with a reusable `useVisitorInit` hook called from `AppInit`. Same behavior, cleaner separation of side-effect logic from rendering.

4. **`AliasAvailabilityStatus` enum + switch** — Replaced inline string unions and `&&` conditional badge rendering in `AliasInput` with a typed enum and `switch`-based badge rendering via a config map.

5. **numeral** — Analytics cards use `numeral` (`formatCount`) for compact display (e.g. `1000` → `1k`, `1500` → `1.5k`) instead of raw `toLocaleString()`.

These were deliberate overrides of the initial AI suggestions, not blind acceptance of generated code.
