import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // Ajusta según el backend de tus compañeros
});

export const loginUser = (data) => api.post("/login", data);
export const registerUser = (data) => api.post("/register", data);
export const getProjects = () => api.get("/projects");
