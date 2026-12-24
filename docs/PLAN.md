# CareX SaaS — Master Plan

Urban Company-style marketplace for elder care / hospital companions. Customer books → nearby verified provider gets instant offer → accepts → customer pays (online or after service).

## 1. Problem
- Families can't find trusted, verified caregivers fast; informal market = no safety, no price clarity.
- Providers have no steady demand, no identity/trust layer.
- Elder care = high trust. Verification, safety, and live visibility are the product, not extras.

## 2. Repos (4)
| Repo | Role | Stack |
|---|---|---|
| `carex` (this) | Public landing/marketing site, SEO. Links to apps. | Static HTML/CSS/JS (keep) |
| `carex-customer-app` | Customer PWA | React + TS + Vite + vite-plugin-pwa + Tailwind |
| `carex-provider-app` | Provider PWA (native later) | Same stack |
| `carex-backend` | Single API for everything | FastAPI, PostgreSQL+PostGIS, Redis, Docker |

Admin/review panel: phase 1 = simple `/admin` role-gated pages inside `carex-customer-app`-style React app → later own repo `carex-admin`. Don't build a 5th repo until needed.

### Backend: ONE, not two
Reasons: bookings, users, payments, dispatch are shared state; two backends = duplicated models, sync bugs, double infra. Use a **modular monolith**: one codebase, one DB, separated by module + route prefix (`/v1/customer/*`, `/v1/provider/*`, `/v1/admin/*`) and role-based auth. Split into services only when scale demands (dispatch first).

## 3. Core flows
**Provider onboarding (trust pipeline)**
`phone OTP → profile → services & rates → experience → docs (govt ID, address proof, photo, certificates) → accept policy → submit → under_review → team approves / rejects / needs_info → approved → can go online`
Provider status: `draft → submitted → under_review → approved | rejected | needs_info → suspended`.
Later: police verification, DigiLocker/3rd-party KYC API, training quiz.

**Customer booking (Urban Company / Rapido style)**
1. Set location: GPS, search/type address, or saved address.
2. See only services **available in that area** (serviceability by geo zone + ≥1 online provider).
3. Pick service → see ranked providers (distance, rating, experience, price) OR "Auto-match".
4. View provider: reviews, experience, verified badge, price.
5. Request booking (now / scheduled).
6. Dispatch → provider accepts → customer notified → **pay online or choose pay-after-service**.
7. Provider en route (live location) → start with **OTP** → complete → rate/review.

**Dispatch (backend heart)**
- Find providers: `approved AND online AND offers(service) AND within radius (PostGIS ST_DWithin)`, ranked by distance + rating + acceptance rate.
- Send offer to top N (3–5) simultaneously, 30–60s timeout, widen radius if none. First accept wins (atomic `UPDATE ... WHERE status='offered'` / row lock). Others get "taken".
- Delivery: WebSocket when app open + Web Push (VAPID; FCM on native) when backgrounded. PWA push on Android works; iOS needs home-screen install → onboard providers on Android first.

**Booking state machine**
`requested → offered → accepted → payment_pending | pay_later → confirmed → provider_enroute → in_progress → completed → settled`
Terminal: `cancelled_by_customer | cancelled_by_provider | expired | no_provider`.

## 4. Business plan
- **Revenue**: commission 20–25% per booking (main); customer convenience/platform fee (₹20–50); monthly care packages (subscription, recurring = best margin, e.g. daily companion for parents); provider lead-priority/boost later.
- **Offline (cash) option**: allowed, but leakage risk. Controls: provider **wallet** — commission auto-debited from wallet/next payout; block going online if dues > limit; small prepaid booking fee online to lock the booking; OTP-start ties service to platform.
- **Payouts**: weekly to provider bank/UPI via Razorpay Route / Cashfree. Platform keeps commission.
- **Trust/safety (moat)**: verified badge, OTP start, live tracking, SOS button, rating floor (auto-suspend < 3.5), insurance partnership later.
- **Launch**: pilot one zone (Okhla / Jamia Nagar / Shaheen Bagh, Delhi). Supply first: onboard 50 verified providers, then open demand. Hospital partnerships (AIIMS, Holy Family, Fortis Escorts).
- **Unit metrics**: provider activation %, booking fill rate, time-to-accept, repeat rate, take rate, cash-leakage %.

## 5. Backend architecture (`carex-backend`)
FastAPI + SQLAlchemy 2 (async) + Alembic + Pydantic v2. PostgreSQL + **PostGIS**. Redis (pub/sub, dispatch timers, rate limit, OTP). Worker: **arq** (or Celery). Object storage: S3-compatible (MinIO local, S3/R2 prod), KYC docs private + signed URLs. Auth: phone OTP → JWT access+refresh, role claims.

```
carex-backend/
├── docker-compose.yml      # api, worker, postgres(postgis), redis, minio
├── Dockerfile
├── pyproject.toml
├── alembic/
├── app/
│   ├── main.py
│   ├── core/        # config, security(jwt,otp), db, redis, logging, errors
│   ├── modules/
│   │   ├── auth/        # otp, tokens, roles
│   │   ├── users/       # user, customer profile, addresses
│   │   ├── providers/   # profile, kyc docs, services/rates, availability, review workflow
│   │   ├── catalog/     # services, categories, zones/serviceability, pricing
│   │   ├── bookings/    # state machine, scheduling, cancellation
│   │   ├── dispatch/    # matching, offers, timers, accept race handling
│   │   ├── payments/    # razorpay, webhooks, wallet, ledger, payouts, commission
│   │   ├── reviews/
│   │   ├── notifications/ # push, sms, whatsapp, ws
│   │   ├── realtime/    # websockets, live location
│   │   ├── admin/       # review queue, approvals, suspensions, reports
│   │   └── support/     # tickets, SOS
│   │   (each: router.py, schemas.py, models.py, service.py, repo.py)
│   └── api/v1/router.py
└── tests/
```

### Core tables
`users(id, phone, role[customer|provider|admin], status)` · `customer_profiles` · `addresses(user_id, label, line, geo geography(Point))` · `provider_profiles(user_id, name, bio, exp_years, languages, review_status, rating, online, last_geo)` · `provider_documents(provider_id, type, file_key, status, reviewer_id, note)` · `review_events(audit trail)` · `services(id, name, base_price, unit)` · `provider_services(provider_id, service_id, rate)` · `zones(polygon, active)` · `bookings(id, customer_id, provider_id, service_id, address_id, geo, scheduled_at, status, price, fee, commission, pay_mode[online|cash], start_otp)` · `booking_offers(booking_id, provider_id, status, expires_at)` · `payments` · `wallet_ledger(provider_id, amount, type, ref)` (append-only) · `payouts` · `reviews(booking_id, rating, text)` · `notifications` · `device_tokens` · `tickets`.

### API sketch (v1)
- Auth: `POST /auth/otp/request`, `/auth/otp/verify`, `/auth/refresh`
- Customer: `GET /customer/services?lat&lng`, `GET /customer/providers?service&lat&lng`, `GET /customer/providers/{id}`, `POST/GET /customer/addresses`, `POST /customer/bookings`, `GET /customer/bookings/{id}`, `POST /…/cancel`, `POST /…/pay`, `POST /…/review`
- Provider: `PUT /provider/profile`, `POST /provider/documents`, `POST /provider/submit-review`, `PUT /provider/services`, `POST /provider/online`, `POST /provider/location`, `GET /provider/offers`, `POST /provider/offers/{id}/accept|reject`, `POST /provider/bookings/{id}/start|complete`, `GET /provider/earnings`
- Admin: `GET /admin/providers?status=submitted`, `POST /admin/providers/{id}/approve|reject|request-info`, `GET /admin/bookings`
- Webhooks: `/payments/razorpay/webhook`
- WS: `/ws` (offers, booking updates, live location)

## 6. App design
**Design language**: reuse landing tokens (obsidian dark, `#0ea5e9` primary, Inter/Manrope) but apps default to **light-on-trust** option later; keep calm healthcare feel. Mobile-first, big touch targets (elders' families, low-end Android), Hindi + English from day 1 (i18n), low-data.

**Customer PWA screens**: Splash/OTP login → Location picker (GPS / search / saved; map pin) → Home (services available here, active booking banner) → Provider list (filters, sort) → Provider detail (reviews, exp, price, verified) → Booking summary (time, address, notes, price breakdown, pay mode) → Searching… (radar animation, matching) → Accepted (provider card, pay) → Live tracking + OTP + SOS → Complete + rate → Bookings history → Profile/Addresses/Support.

**Provider PWA screens**: OTP login → Onboarding wizard (profile, services/rates, experience, docs upload, policy accept, submit) → Review status screen (pending / needs info / approved) → Home (online toggle, today, earnings) → **Incoming offer** full-screen (service, distance, price, countdown, Accept/Reject) → Job detail (navigate, call, start OTP) → Complete → Earnings/wallet/payouts → Ratings → Profile/Docs/Support.

**Admin**: review queue → provider detail with doc viewer → approve/reject/request-info with notes → dashboards.

PWA: manifest, service worker (cache shell, offline fallback), Web Push, install prompt, background geolocation limits (PWA can't track in background reliably → a key reason provider goes native later).

## 7. Phases
0. **Foundation** — repos, docker-compose, CI, env, CLAUDE.md in each (done: docs + CLAUDE.md).
1. **Backend core** — auth/OTP, users, addresses, catalog+zones, provider profile+KYC upload, admin review endpoints. Seed services.
2. **Provider PWA** — login, onboarding wizard, review status. + minimal admin review UI. *(supply must exist first)*
3. **Customer PWA** — location, serviceable services, provider list/detail, booking request.
4. **Dispatch + realtime** — offers, accept race, WS + Web Push, provider home/offer screen, tracking.
5. **Payments** — Razorpay online, cash/pay-later, wallet+commission ledger, payouts, refunds/cancellation fees.
6. **Trust & ops** — reviews, SOS, support, notifications (SMS/WhatsApp), analytics, fraud rules.
7. **Pilot launch** (one zone) → iterate → native provider app (React Native / Flutter, background location + FCM).

Landing site work (this repo, parallel): replace demo-login/localStorage flows with CTAs "Book Care" → customer app, "Become a Provider" → provider app; add pricing/FAQ/safety/policy pages (provider policy page needed for onboarding); SEO, per-area pages. Keep static; keep demo pages out of production.

## 8. Risks
Cash leakage · provider no-shows (penalties, rating floor) · safety incident (verification, SOS, insurance) · chicken-and-egg supply/demand (supply first, one zone) · iOS PWA push limits · KYC/DPDP-Act data compliance (encrypt docs, consent, retention) · payment compliance (use Razorpay, never store card data).

## 9. Open decisions
SMS/OTP provider (MSG91/Twilio) · maps (Google Maps vs Mapbox/OLA Maps) · KYC vendor · hosting (AWS Mumbai / Render / Fly) · commission % · cancellation fee rules.
