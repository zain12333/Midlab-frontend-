export const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000/api/v1";

// Get token dynamically (always gets the current token from localStorage)
export const getToken = () => localStorage.getItem("token");
