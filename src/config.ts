// App URLs used by CTAs. Override with VITE_* env vars (set in Vercel). Production defaults to the planned subdomains.
const prod = import.meta.env.PROD;
export const CUSTOMER_APP = import.meta.env.VITE_CUSTOMER_APP_URL ?? (prod ? 'https://app.carexhelper.com' : 'http://localhost:5173');
export const PROVIDER_APP = import.meta.env.VITE_PROVIDER_APP_URL ?? (prod ? 'https://partner.carexhelper.com' : 'http://localhost:5174');
