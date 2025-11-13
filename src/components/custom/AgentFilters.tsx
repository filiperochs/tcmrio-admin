"use client";

import { Search, Filter } from "lucide-react";
import { useState } from "react";
import type { AgentStatus, AgentFilters as AgentFiltersType } from "@/types/agent";

interface AgentFiltersProps {
  onFilterChange: (filters: AgentFiltersType) => void;
}

export function AgentFilters({ onFilterChange }: AgentFiltersProps) {
  const [nome, setNome] = useState("");
  const [status, setStatus] = useState<AgentStatus | "">("");
  const [showFilters, setShowFilters] = useState(false);

  const handleNomeChange = (value: string) => {
    setNome(value);
    onFilterChange({ nome: value || undefined, status: status || undefined });
  };

  const handleStatusChange = (value: AgentStatus | "") => {
    setStatus(value);
    onFilterChange({ nome: nome || undefined, status: value || undefined });
  };

  const clearFilters = () => {
    setNome("");
    setStatus("");
    onFilterChange({});
  };

  const hasActiveFilters = nome || status;

  return (
    <div className="w-full space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={nome}
          onChange={(e) => handleNomeChange(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white px-10 py-2.5 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <Filter className="h-4 w-4" />
          Filtros
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            Limpar
          </button>
        )}
      </div>

      {showFilters && (
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="status-filter"
                className="mb-2 block text-sm font-medium text-zinc-700"
              >
                Status
              </label>
              <select
                id="status-filter"
                value={status}
                onChange={(e) =>
                  handleStatusChange(e.target.value as AgentStatus | "")
                }
                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200"
              >
                <option value="">Todos os status</option>
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="suspenso">Suspenso</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

