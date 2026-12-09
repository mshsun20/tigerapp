// SSO Axios Instance Configuration using Keycloak
import axios from "axios";

const appenv = import.meta.env.VITE_APP_ENV || "development";

const baseUrl = {
    production: import.meta.env.VITE_APIURL_PRD,
    quality: import.meta.env.VITE_APIURL_QAS,
    development: import.meta.env.VITE_APIURL_DEV,
};

const axiosInstance = axios.create({
    baseURL: baseUrl[appenv] || "/api",
    withCredentials: true,
    timeout: 30000,
});

let interceptorsInstalled = false;

export const setupInterceptors = () => {
    if (interceptorsInstalled) return;

    interceptorsInstalled = true;

    axiosInstance.interceptors.request.use(
        (config) => {
            config.headers = config.headers || {};

            config.headers.Accept = "application/json";

            const isFormData =
                typeof FormData !== "undefined" &&
                config.data instanceof FormData;

            if (config.data && !isFormData) {
                config.headers["Content-Type"] = "application/json";
            }

            return config;
        },
        (error) => Promise.reject(error)
    );
};

export default axiosInstance;
