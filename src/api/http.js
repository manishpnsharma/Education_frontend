import axios from "axios";

export const http = axios.create({
  baseURL: "http://localhost:8080/api/v1",headers: {
    "Content-Type": "application/json",
  },  
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export const createstudent = async(payload) => {
  const res = await http.post("/api/v1/students", payload);
  return res.data;
}