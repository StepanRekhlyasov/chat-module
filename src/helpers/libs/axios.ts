import axios from "axios";
import type { AxiosInstance } from "axios";
// import { generateSessionUid } from "..";

export const http : AxiosInstance = axios.create({
  baseURL: 'https://n8n.itmedical.com/webhook/api/v1/cfa/patient/',
  headers: {
    "Content-type": "application/json",
  },
});

// http.interceptors.request.use(

//   (config) => {
//     const token = localStorage.getItem("cfa_token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//       return config;

//     }

//     let session = localStorage.getItem('cfa_session')
//     if(!session){
//       localStorage.setItem('cfa_session', session = generateSessionUid())
//     }
//     config.headers.Authorization = `Session ${session}`;
//     return config;
//   },

//   (error) => {
//     return Promise.reject(error);
//   }
// );
