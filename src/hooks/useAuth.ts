"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { toast } from "sonner";

import { authStorage, type AuthUser } from "@/lib/auth";
import { authApi } from "@/lib/auth-api";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => authStorage.getUser());
  const [isLoading] = useState(false);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login(email, password);
      authStorage.setToken(response.token);
      setUser(response.user);

      // Disparar evento customizado para atualizar Header
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth-change"));
      }

      toast.success("Login realizado com sucesso!");
      router.push("/painel");
      return { success: true };
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data?.error || "Erro ao realizar login";
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    }
  };

  const logout = () => {
    authStorage.removeToken();
    setUser(null);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("auth-change"));
    }

    toast.success("Logout realizado com sucesso!");
    router.push("/login");
  };

  const isAuthenticated = !!user;

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
  };
}

