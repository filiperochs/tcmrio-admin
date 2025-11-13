"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { agentsApi } from "@/lib/api";
import type { Agent, AgentFilters as AgentFiltersType } from "@/types/agent";
import { AgentFilters } from "@/components/custom/AgentFilters";
import { AgentTable } from "@/components/custom/AgentTable";
import { AgentModal } from "@/components/custom/AgentModal";
import { ProtectedRoute } from "@/components/custom/ProtectedRoute";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

function PanelPageContent() {
  const [filters, setFilters] = useState<AgentFiltersType>({});
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: agents = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["agents", filters],
    queryFn: () => agentsApi.getAll(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  const handleFilterChange = (newFilters: AgentFiltersType) => {
    setFilters(newFilters);
  };

  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsModalOpen(true);
  };

  if (isError) {
    toast.error("Erro ao carregar agentes", {
      description: error instanceof Error ? error.message : "Tente novamente mais tarde",
    });
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="mb-2 text-2xl font-bold text-zinc-900">
            Agentes Públicos
          </h2>
          <p className="text-sm text-zinc-600">
            Visualize e gerencie os dados dos agentes públicos do TCMRio
          </p>
        </div>

        <div className="mb-6">
          <AgentFilters onFilterChange={handleFilterChange} />
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-12">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
              <p className="text-sm text-zinc-500">
                Carregando agentes...
              </p>
            </div>
          </div>
        ) : isError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-medium text-red-800">
              Erro ao carregar agentes. Tente novamente mais tarde.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="text-2xl font-bold text-zinc-900">
                  {agents.length}
                </div>
                <div className="text-xs text-zinc-500">
                  Total
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="text-2xl font-bold text-green-600">
                  {agents.filter((a) => a.status === "ativo").length}
                </div>
                <div className="text-xs text-zinc-500">
                  Ativos
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="text-2xl font-bold text-zinc-600">
                  {agents.filter((a) => a.status === "inativo").length}
                </div>
                <div className="text-xs text-zinc-500">
                  Inativos
                </div>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <div className="text-2xl font-bold text-red-600">
                  {agents.filter((a) => a.status === "suspenso").length}
                </div>
                <div className="text-xs text-zinc-500">
                  Suspensos
                </div>
              </div>
            </div>

            <AgentTable agents={agents} onAgentClick={handleAgentClick} />
          </>
        )}
      </main>

      <AgentModal
        agent={selectedAgent}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}

export default function PanelPage() {
  return (
    <ProtectedRoute>
      <PanelPageContent />
    </ProtectedRoute>
  );
}
