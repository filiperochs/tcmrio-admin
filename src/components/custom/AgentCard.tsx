"use client";

import { User, Mail, Phone, Building2 } from "lucide-react";
import { motion } from "motion/react";
import classNames from "classnames";

import type { Agent } from "@/types/agent";

interface AgentCardProps {
  agent: Agent;
  onClick: () => void;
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

export function AgentCard({ agent, onClick }: AgentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="cursor-pointer rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-zinc-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-zinc-500" />
              <h3 className="font-semibold text-zinc-900">
                {agent.nome}
              </h3>
            </div>
            <p className="mt-1 text-sm text-zinc-600">
              {agent.cargo}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-zinc-600">
              <Building2 className="h-3.5 w-3.5" />
              <span>{agent.departamento}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-600">
              <Mail className="h-3.5 w-3.5" />
              <span className="truncate">{agent.email}</span>
            </div>
            {agent.telefone && (
              <div className="flex items-center gap-2 text-zinc-600">
                <Phone className="h-3.5 w-3.5" />
                <span>{agent.telefone}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className={classNames("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", statusColors[agent.status])}
          >
            {statusLabels[agent.status]}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

