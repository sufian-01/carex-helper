// App URLs used by CTAs. Override per environment with VITE_* vars.
export const CUSTOMER_APP = import.meta.env.VITE_CUSTOMER_APP_URL ?? 'http://localhost:5173';
export const PROVIDER_APP = import.meta.env.VITE_PROVIDER_APP_URL ?? 'http://localhost:5174';
