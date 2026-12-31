import axios from "axios";
import { API_BASE_URL } from "@/lib/env";
import { clearSession, getAccessToken } from "@/lib/session";

const AUTH_PATHS = ["/login", "/register"];

let onUnauthorized = null;
let isHandlingUnauthorized = false;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

function normalizeError(error) {
  const status = error.response?.status ?? 0;
  const data = error.response?.data;

  let message = "Something went wrong. Please try again.";
  let fieldErrors = null;

  if (typeof data === "string" && data.trim()) {
    message = data.trim();
  } else if (data && typeof data === "object") {
    if (typeof data.message === "string" && data.message.trim()) {
      message = data.message.trim();
    } else if (typeof data.error === "string" && data.error.trim()) {
      message = data.error.trim();
    }
    if (data.fieldErrors && typeof data.fieldErrors === "object") {
      fieldErrors = data.fieldErrors;
    } else if (data.errors && typeof data.errors === "object") {
      fieldErrors = data.errors;
    }
  } else if (!error.response) {
    message = "Network error. Check that the API gateway is running.";
  }

  return { status, message, fieldErrors, raw: error };
}

export const http = axios.create({
  baseURL: API_BASE_URL,
});

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = normalizeError(error);

    if (normalized.status === 401) {
      clearSession();
      const path = window.location.pathname;
      const isOnAuthPage = AUTH_PATHS.some((p) => path.startsWith(p));

      if (!isOnAuthPage && !isHandlingUnauthorized) {
        isHandlingUnauthorized = true;
        try {
          onUnauthorized?.(normalized);
        } finally {
          setTimeout(() => {
            isHandlingUnauthorized = false;
          }, 0);
        }
      }
    }

    return Promise.reject(normalized);
  }
);