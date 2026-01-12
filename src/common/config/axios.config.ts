import axios from "axios";

export const axiosRequest = axios.create({
  baseURL: process.env.REACT_APP_BE_URL,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
  // withCredentials: true, // ← TẠM THỜI comment dòng này
});

// Chặn request để add access token
axiosRequest.interceptors.request.use(async (config) => {
  // TẠM THỜI comment phần này vì chưa có token
  // const accessToken = store.getState().account.accessToken;
  // if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;

  return config;
});

// TẠM THỜI comment toàn bộ response interceptor (phần refresh token)
// axiosRequest.interceptors.response.use(
//   (response) => (response.data instanceof Blob ? response : response.data),
//   async (error) => {
//     // ... toàn bộ logic refresh token
//   }
// );

// Thay bằng cái đơn giản này:
axiosRequest.interceptors.response.use(
  (response) => (response.data instanceof Blob ? response : response.data),
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error.response?.data || error);
  }
);
