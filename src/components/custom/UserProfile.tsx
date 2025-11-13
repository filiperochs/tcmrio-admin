"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, User } from "lucide-react";

import { AuthUser } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";

interface UserProfileProps {
  user: AuthUser | null;
}

export function UserProfile({ user }: UserProfileProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();

  if (!user) {
    return (
      <Link href="/login">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors hover:bg-zinc-800"
        >
          <User className="h-5 w-5" />
        </button>
      </Link>
    );
  }

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors hover:bg-zinc-800"
        onClick={() => setIsOpen(true)}
      >
        <User className="h-5 w-5" />
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Perfil do Usuário</DialogTitle>
            <DialogDescription>Informações da sua conta</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-500">Nome</div>
              <div className="text-zinc-900">{user.name}</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-500">Email</div>
              <div className="text-zinc-900">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}