"use client";

import {
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  DollarSign,
  FileText,
} from "lucide-react";
import classNames from "classnames";

import type { Agent } from "@/types/agent";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AgentModalProps {
  agent: Agent | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusColors = {
  ativo: "bg-green-100 text-green-800",
  inativo: "bg-zinc-100 text-zinc-800",
  suspenso: "bg-red-100 text-red-800",
};

const statusLabels = {
  ativo: "Ativo",
  inativo: "Inativo",
  suspenso: "Suspenso",
};

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return dateString;
  }
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function AgentModal({ agent, open, onOpenChange }: AgentModalProps) {
  if (!agent) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {agent.nome}
          </DialogTitle>
          <DialogDescription>Detalhes completos do agente público</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium text-zinc-700">
              Status
            </span>
            <span
              className={classNames("inline-flex items-center rounded-full px-3 py-1 text-sm font-medium", statusColors[agent.status])}
            >
              {statusLabels[agent.status]}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <User className="h-4 w-4" />
                <span className="font-medium">Cargo</span>
              </div>
              <p className="text-zinc-900">{agent.cargo}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Building2 className="h-4 w-4" />
                <span className="font-medium">Departamento</span>
              </div>
              <p className="text-zinc-900">
                {agent.departamento}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Mail className="h-4 w-4" />
                <span className="font-medium">Email</span>
              </div>
              <p className="break-all text-zinc-900">
                {agent.email}
              </p>
            </div>

            {agent.telefone && (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Phone className="h-4 w-4" />
                  <span className="font-medium">Telefone</span>
                </div>
                <p className="text-zinc-900">
                  {agent.telefone}
                </p>
              </div>
            )}

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">Data de Admissão</span>
              </div>
              <p className="text-zinc-900">
                {formatDate(agent.dataAdmissao)}
              </p>
            </div>

            {agent.salario && (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-medium">Salário</span>
                </div>
                <p className="text-zinc-900">
                  {formatCurrency(agent.salario)}
                </p>
              </div>
            )}
          </div>

          {agent.observacoes && (
            <div className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-700">
                <FileText className="h-4 w-4" />
                Observações
              </div>
              <p className="text-sm text-zinc-600">
                {agent.observacoes}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

