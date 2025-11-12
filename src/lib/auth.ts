// Utilitários para autenticação mock
// Em produção, isso seria integrado com NextAuth.js adequadamente

export interface AuthUser {
  email: string;
  name: string;
}

export interface AuthToken {
  token: string;
  user: AuthUser;
}

export const authStorage = {
  getToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  },

  setToken: (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem("auth_token", token);
  },

  removeToken: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem("auth_token");
  },

  getUser: (): AuthUser | null => {
    if (typeof window === "undefined") return null;
    const token = localStorage.getItem("auth_token");
    if (!token) return null;

    try {
      // Decodificar base64 no browser
      const decoded = JSON.parse(
        atob(token)
      );
      return {
        email: decoded.email,
        name: decoded.name,
      };
    } catch {
      return null;
    }
  },
};

