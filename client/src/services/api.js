import axios from "axios";

const api = axios.create({

    baseURL:
        "http://localhost/ContactManagementSystem/server/api/",

    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    },

    withCredentials: true

});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

api.interceptors.request.use(

    (config) => config,

    (error) => Promise.reject(error)

);

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response) {

            console.error(
                "API Error:",
                error.response.data
            );

        } else {

            console.error(
                "Network Error:",
                error.message
            );

        }

        return Promise.reject(error);

    }

);

export default api;