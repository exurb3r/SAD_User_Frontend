import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000', // https://sad-user-frontend.vercel.app/
    withCredentials: true,
});

export default api;