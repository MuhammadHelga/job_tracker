import axios from "axios";

const apiAxios = axios.create({
    baseURL: "http://localhost:8000/api",
});

apiAxios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default apiAxios;