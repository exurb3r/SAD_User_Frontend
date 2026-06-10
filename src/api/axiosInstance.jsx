import axios from 'axios';

const api = axios.create({
    baseURL: 'https://sad-backend-armztronggym.onrender.com',
    withCredentials: true,
});

export default api;