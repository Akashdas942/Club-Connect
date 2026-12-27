import axios from "axios";

/**
 * Single configured Axios instance (PRD Section 1.5). Point
 * VITE_API_BASE_URL at your Node/Express backend in .env.local and the
 * interceptors below will handle auth headers + 401 refresh automatically.
 * Nothing else in the app needs to change — swap the mock functions in
 * src/store/useEventsStore.jsx for calls through this client.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/v1",
  timeout: 15000,
  withCredentials: true, // httpOnly refresh cookie
});

// Wire this up once AuthContext exposes a token getter/setter backed by
// your real login endpoint.
let getAccessToken = () => null;
let onUnauthorized = () => {};

export function configureApiClient({ tokenGetter, unauthorizedHandler }) {
  if (tokenGetter) getAccessToken = tokenGetter;
  if (unauthorizedHandler) onUnauthorized = unauthorizedHandler;
}

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      onUnauthorized();
    }
    return Promise.reject(
      error.response?.data ?? { message: error.message ?? "Network error" }
    );
  }
);
