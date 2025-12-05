import axios from "axios";
import type { AxiosInstance } from "axios";

export const http : AxiosInstance = axios.create({
  baseURL: '/webhook/dev/cfa/patient/',
  headers: {
    "Content-type": "application/json",
  },
});
