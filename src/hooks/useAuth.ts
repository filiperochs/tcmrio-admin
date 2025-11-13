"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authStorage, type AuthUser } from "@/lib/auth";
import { authApi } from "@/lib/auth-api";
import { toast } from "sonner";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = authStorage.getUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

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
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || "Erro ao realizar login";
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    authStorage.removeToken();
    setUser(null);
    
    // Disparar evento customizado para atualizar Header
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

