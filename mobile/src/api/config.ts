const defaultApiUrl = "https://notvene-copia-1.onrender.com/api";
const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

export const API_BASE_URL = (
  configuredApiUrl || defaultApiUrl
).replace(/\/+$/, "");
