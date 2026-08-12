import axios, { Axios } from "axios";
import { removeItem } from "framer-motion";

// const baseURL = "https://api.freeapi.app/api/v1/";
// const headers = {
//   "Content-type": "application/json",
//   Authorization: `Bearer ${localStorage.getItem("accessToken") || ''}`,
// };

export const AxiosInstance = axios.create({
  baseURL: "https://api.freeapi.app/api/v1/",
  headers: {
    "Content-type": "application/json",
    // Authorization: `Bearer ${localStorage.getItem("accessToken") || ""}`,
  },
});

AxiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      AxiosInstance.defaults.headers.common["Authorization"] =
        `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// response interceptor to hankle token refresh:
AxiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // if 401 error and not already retry:
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      // attempt to handle token refresh:
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const res = await axios.post(
          "https://api.freeapi.app/api/v1/users/refresh_token",
          { refreshToken },
        );

        const { accessToken } = res.data.data;
        localStorage.getItem("accessToken", accessToken);
        AxiosInstance.defaults.headers.common["Authorization"] =
          `Bearer ${accessToken}`;
      } catch (err) {
        window.location.href = "/login";
        // clear tokens on failure:
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        return Promise.reject(err);
      }
    }
    return Promise.reject(error)
  },
);
