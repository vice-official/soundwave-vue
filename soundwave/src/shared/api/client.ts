import axios from 'axios'

const BASE_URL = 'https://itunes.apple.com';

export const queryClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        timeout: 10_000,
    }
})