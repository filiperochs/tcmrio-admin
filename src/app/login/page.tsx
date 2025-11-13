"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, Lock, LogIn } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

import { InputWithIcon } from "@/components/custom/InputWithIcon";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await login(email, password);

    if (result?.success === false) {
      setIsSubmitting(false);
      toast.error(result?.error || "Erro ao realizar login");
    }
  };

  return (
    <div className="min-h-[calc(100vh-100px)] bg-zinc-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg border border-zinc-200 shadow-sm p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-zinc-900 text-white">
                <LogIn className="h-6 w-6" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 mb-2">
              TCMRio Admin
            </h1>
            <p className="text-sm text-zinc-600">
              Faça login para acessar o painel administrativo
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputWithIcon
              icon={Mail}
              label="Email"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              disabled={isSubmitting}
            />

            <InputWithIcon
              icon={Lock}
              label="Senha"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={isSubmitting}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 disabled:bg-zinc-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  Entrar
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-lg bg-zinc-50 border border-zinc-200">
            <p className="text-xs font-medium text-zinc-700 mb-2">
              Credenciais de teste:
            </p>
            <div className="space-y-1 text-xs text-zinc-600">
              <p>
                <span className="font-medium">Admin:</span> admin@tcm.rj.gov.br / admin123
              </p>
              <p>
                <span className="font-medium">Usuário:</span> user@tcm.rj.gov.br / user123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
