import axios from "axios";
import type { Agent, AgentFilters } from "@/types/agent";

const api = axios.create({
  baseURL: "/api",
});

export const agentsApi = {
  getAll: async (filters?: AgentFilters): Promise<Agent[]> => {
    const params = new URLSearchParams();
    if (filters?.nome) params.append("nome", filters.nome);
    if (filters?.status) params.append("status", filters.status);
    if (filters?.departamento) params.append("departamento", filters.departamento);

    const response = await api.get<Agent[]>("/agents", { params });
    return response.data;
  },

  getById: async (id: string): Promise<Agent> => {
    const response = await api.get<Agent>(`/agents/${id}`);
    return response.data;
  },
};

