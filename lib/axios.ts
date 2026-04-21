// lib/axios.ts
import axios from "axios";
import { useAuth } from "@clerk/nextjs";

const axiosInstance = axios.create({
  baseURL: "http://172.16.17.208:8080",
});

export default axiosInstance;

// Custom hook untuk axios + clerk token
export function useAxiosWithAuth() {
  const { getToken } = useAuth();

  const authAxios = axios.create({
    baseURL: "http://172.16.17.208:8080",
  });

  authAxios.interceptors.request.use(async (config) => {
    const token = await getToken(); // JWT dari Clerk
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return authAxios;
}
