import api, { setAuthToken } from './api';

export type LoginDto = { username: string; password: string };
export type AuthResponse = { accessToken: string; user: { id: number; username: string } };

export const login = async (dto: LoginDto) => {
  const { data } = await api.post<AuthResponse>('/auth/login', dto);
  setAuthToken(data.accessToken);
  return data;
};

export const logout = async () => {
  setAuthToken(undefined);
};


