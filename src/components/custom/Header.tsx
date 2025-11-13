"use client";

import { Users } from "lucide-react";
import { UserProfile } from "./UserProfile";
import { authStorage } from "@/lib/auth";
import { useEffect, useState } from "react";
import type { AuthUser } from "@/lib/auth";

export function Header() {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    return authStorage.getUser();
  });

  useEffect(() => {
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      setUser(authStorage.getUser());
    };

    window.addEventListener("storage", handleStorageChange);

    // Custom event para mudanças no mesmo tab
    const handleAuthChange = () => {
      setUser(authStorage.getUser());
    };

    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-zinc-900 sm:text-xl">
                TCMRio Admin
              </h1>
              <p className="hidden text-xs text-zinc-500 sm:block">
                Painel Administrativo
              </p>
            </div>
          </div>

          <UserProfile user={user} />
        </div>
      </div>
    </header>
  );
}