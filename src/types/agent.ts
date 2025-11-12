export type AgentStatus = "ativo" | "inativo" | "suspenso";

export interface Agent {
  id: string;
  nome: string;
  cargo: string;
  status: AgentStatus;
  email: string;
  telefone?: string;
  departamento: string;
  dataAdmissao: string;
  salario?: number;
  observacoes?: string;
}

export interface AgentFilters {
  nome?: string;
  status?: AgentStatus;
  departamento?: string;
}

