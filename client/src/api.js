import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://localhost:8443/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});
