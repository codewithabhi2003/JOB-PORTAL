import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3163/api/v1",
  withCredentials: true, // ✅ always send cookies
});

export default axiosInstance;
