import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL as string | undefined;

export const api = axios.create({
  baseURL: baseURL || undefined,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});
