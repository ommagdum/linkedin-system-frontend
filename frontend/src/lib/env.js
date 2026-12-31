const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

if (!rawApiBaseUrl) {
    throw new Error(
    "Missing VITE_API_BASE_URL. Copy .env.example to .env.local and set it (e.g. http://localhost:8080)."
    );
}

export const API_BASE_URL = rawApiBaseUrl.replace(/\/+$/, "");