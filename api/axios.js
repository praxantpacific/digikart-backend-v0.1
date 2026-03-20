// api/axios.js
import axios from "axios";

// Create a single axios instance
const api = axios.create({
  baseURL: "http://localhost:5000/api", // your backend API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage or sessionStorage
    const userInfo =
      JSON.parse(localStorage.getItem("userInfo")) ||
      JSON.parse(sessionStorage.getItem("userInfo"));

    if (userInfo?.token) {
      config.headers["Authorization"] = `Bearer ${userInfo.token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to catch unauthorized errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Optional: logout user if 401 received
    if (error.response?.status === 401) {
      localStorage.removeItem("userInfo");
      sessionStorage.removeItem("userInfo");
      window.location.href = "/login"; // redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;