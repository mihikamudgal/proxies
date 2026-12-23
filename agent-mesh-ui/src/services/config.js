export const BACKEND_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8080";

export const AUTH_URL = `${BACKEND_URL}/api/auth`;