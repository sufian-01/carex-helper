# CareX: deployment cheat sheet

| Piece | Repo | Host | URL |
|---|---|---|---|
| Landing | `carex` | Vercel | https://carexhelper.com |
| Customer PWA | `carex_app_customer` | Vercel | https://app.carexhelper.com |
| Provider PWA | `carex_app_provider` | Vercel | https://partner.carexhelper.com |
| API + admin console | `carex_app_backend` | Render (Docker + Postgres) | https://api.carexhelper.com (`/console`) |

## Order
1. **Backend first** (see `carex_app_backend/DEPLOY.md`): Render blueprint, env vars, custom domain `api.carexhelper.com`. Check `/healthz`.
2. **Customer app**: Vercel → New Project → repo `carex_app_customer` (framework Vite is detected from `vercel.json`). Env: `VITE_API_URL=https://api.carexhelper.com`, `VITE_LANDING_URL=https://carexhelper.com`. Domain `app.carexhelper.com`.
3. **Provider app**: same with repo `carex_app_provider`, domain `partner.carexhelper.com`.
4. **Landing** (already deployed): env `VITE_CUSTOMER_APP_URL=https://app.carexhelper.com`, `VITE_PROVIDER_APP_URL=https://partner.carexhelper.com` (these are also the production defaults).

## DNS at GoDaddy (add a CNAME for each; value comes from the host's domain screen)
| Name | Type | Value |
|---|---|---|
| `app` | CNAME | Vercel shows it (like `cname.vercel-dns.com` or `xxxx.vercel-dns-017.com`) |
| `partner` | CNAME | same |
| `api` | CNAME | Render shows it (`<service>.onrender.com`) |
| Resend | TXT/MX/CNAME | records Resend shows when you verify `carexhelper.com` (for OTP email) |

## Installing as an app (PWA)
Both apps are installable. On Android Chrome the app shows an **Install** card on the sign-in screen (Chrome also offers "Add to Home screen"). On iPhone: Safari → Share → Add to Home Screen. The landing site's "Book care" and "Become a provider" buttons open the apps, which is where the install prompt appears. Browsers only allow installing from the app's own origin, so the install happens inside the app, not on the landing page.

## Launch checklist
- [ ] Backend `/healthz` ok, `/console` admin sign-in works (email code arrives).
- [ ] Register a provider in the provider app, upload documents, approve it in `/console`.
- [ ] Provider goes online, customer books, provider accepts, customer confirms, start code, complete, rating.
- [ ] Set `ONLINE_PAYMENTS=false` (cash only) until Razorpay is added.
- [ ] Postgres backups on; R2 bucket private.
