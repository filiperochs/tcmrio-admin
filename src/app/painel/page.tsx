"use client";

import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { agentsApi } from "@/lib/api";

import type { Agent, AgentFilters as AgentFiltersType } from "@/types/agent";

import { AgentFilters } from "@/components/custom/AgentFilters";
import { AgentTable } from "@/components/custom/AgentTable";
import { AgentModal } from "@/components/custom/AgentModal";
import { ProtectedRoute } from "@/components/custom/ProtectedRoute";
import { LoadingSpinner } from "@/components/custom/LoadingSpinner";
import { ErrorState } from "@/components/custom/ErrorState";
import { StatCard } from "@/components/custom/StatCard";
import { PageHeader } from "@/components/custom/PageHeader";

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

  const hasShownError = useRef(false);

  useEffect(() => {
    if (isError && !hasShownError.current) {
      hasShownError.current = true;
      toast.error("Erro ao carregar agentes", {
        description: error instanceof Error ? error.message : "Tente novamente mais tarde",
      });
    }
    if (!isError) {
      hasShownError.current = false;
    }
  }, [isError, error]);

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <PageHeader
          title="Agentes Públicos"
          description="Visualize e gerencie os dados dos agentes públicos do TCMRio"
        />

        <div className="mb-6">
          <AgentFilters onFilterChange={handleFilterChange} />
        </div>

        {isLoading ? (
          <LoadingSpinner message="Carregando agentes..." />
        ) : isError ? (
          <ErrorState message="Erro ao carregar agentes. Tente novamente mais tarde." />
        ) : (
          <>
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatCard value={agents.length} label="Total" />
              <StatCard
                value={agents.filter((a) => a.status === "ativo").length}
                label="Ativos"
                valueColor="green"
              />
              <StatCard
                value={agents.filter((a) => a.status === "inativo").length}
                label="Inativos"
                valueColor="zinc"
              />
              <StatCard
                value={agents.filter((a) => a.status === "suspenso").length}
                label="Suspensos"
                valueColor="red"
              />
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
