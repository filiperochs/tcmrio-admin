import axios from "axios";
import type { AuthToken } from "./auth";

const api = axios.create({
  baseURL: "/api",
});

export const authApi = {
  login: async (email: string, password: string): Promise<AuthToken> => {
    const response = await api.post<AuthToken>("/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  verify: async (token: string): Promise<{ valid: boolean; user?: { email: string; name: string } }> => {
    const response = await api.post("/auth/verify", { token });
    return response.data;
  },
};

