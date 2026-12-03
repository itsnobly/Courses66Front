import axios from 'axios';

export const API_POST = 'https://dummyjson.com';

export const api = axios.create({
  baseURL: API_POST,
  headers: {
    'Content-type': 'application/json',
  },
});
