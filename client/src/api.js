import axios from "axios";

const BASE_URL = "http://localhost:3000/api";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT Bearer token to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Drop-in wrapper compatible with existing apiRequest(path, options) calls
export const apiRequest = async (path, options = {}) => {
  try {
    const method = (options.method || "GET").toLowerCase();
    const data =
      typeof options.body === "string"
        ? JSON.parse(options.body)
        : options.data ?? options.body;

    const response = await api.request({
      url: path,
      method,
      data,
      headers: options.headers,
      params: options.params,
    });

    return response.data;
  } catch (error) {
    const errRes = error.response || {};
    const errData = errRes.data || {};
    const message = errData.message || error.message || "Request failed";
    console.log(message);
    throw new Error(message);
  }
};
