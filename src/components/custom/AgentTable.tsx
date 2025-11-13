"use client";

import type { Agent } from "@/types/agent";
import { Mail, Building2 } from "lucide-react";
import { motion } from "motion/react";

interface AgentTableProps {
  agents: Agent[];
  onAgentClick: (agent: Agent) => void;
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

export function AgentTable({ agents, onAgentClick }: AgentTableProps) {
  if (agents.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center">
        <p className="text-zinc-500">
          Nenhum agente encontrado.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead className="border-b border-zinc-200 bg-zinc-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                Nome
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                Cargo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                Departamento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white">
            {agents.map((agent, index) => (
              <motion.tr
                key={agent.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => onAgentClick(agent)}
                className="cursor-pointer transition-colors hover:bg-zinc-50"
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="font-medium text-zinc-900">
                    {agent.nome}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  {agent.cargo}
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  {agent.departamento}
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600">
                  {agent.email}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[agent.status]}`}
                  >
                    {statusLabels[agent.status]}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {agents.map((agent, index) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            onClick={() => onAgentClick(agent)}
            className="cursor-pointer rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-zinc-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div>
                  <h3 className="font-semibold text-zinc-900">
                    {agent.nome}
                  </h3>
                  <p className="text-sm text-zinc-600">
                    {agent.cargo}
                  </p>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 text-zinc-600">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{agent.departamento}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-600">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="truncate">{agent.email}</span>
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[agent.status]}`}
              >
                {statusLabels[agent.status]}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

