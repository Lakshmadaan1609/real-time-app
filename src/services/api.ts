import axios from 'axios';
import { Platform } from 'react-native';

const ANDROID_EMULATOR_HOST = '10.0.2.2';
const IOS_SIM_HOST = 'localhost';

const host = Platform.OS === 'android' ? ANDROID_EMULATOR_HOST : IOS_SIM_HOST;
const API_BASE_URL = __DEV__ ? `http://${host}:3000` : 'https://your-prod-api.com';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const setAuthToken = (token?: string) => {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
};

export default api;

