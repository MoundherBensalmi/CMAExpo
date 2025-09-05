import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://192.168.1.37:3000",
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;
