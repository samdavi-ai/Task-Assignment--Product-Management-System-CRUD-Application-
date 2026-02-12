import axios from 'axios';
import { toast } from 'react-toastify';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a response interceptor
api.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        // Any status codes that falls outside the range of 2xx cause this function to trigger
        const message = error.response?.data?.error || error.response?.data?.message || 'Something went wrong';

        // Handle validation errors (map to string if object)
        if (typeof error.response?.data === 'object' && !error.response?.data?.error) {
            // If it's a validation error map (fieldName: errorMessage)
            const validationErrors = Object.values(error.response.data).join(', ');
            if (validationErrors) {
                toast.error(validationErrors);
                return Promise.reject(error);
            }
        }

        toast.error(message);
        return Promise.reject(error);
    }
);

export default api;
