import axios from "axios";

// Backend base URL
const api = axios.create({
  baseURL: "http://localhost:9092/api", // backend port tumhare application.properties me 9092 hai
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
