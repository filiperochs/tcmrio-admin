import { NextRequest, NextResponse } from "next/server";
import type { Agent, AgentFilters } from "@/types/agent";

// Mock data - Simulação de dados de agentes públicos
const mockAgents: Agent[] = [
  {
    id: "1",
    nome: "João Silva",
    cargo: "Analista de Controle Interno",
    status: "ativo",
    email: "joao.silva@tcm.rj.gov.br",
    telefone: "(21) 99999-9999",
    departamento: "Controle Interno",
    dataAdmissao: "2020-01-15",
    salario: 8500,
    observacoes: "Especialista em auditoria de processos administrativos.",
  },
  {
    id: "2",
    nome: "Maria Santos",
    cargo: "Coordenadora de Fiscalização",
    status: "ativo",
    email: "maria.santos@tcm.rj.gov.br",
    telefone: "(21) 98888-8888",
    departamento: "Fiscalização",
    dataAdmissao: "2018-03-20",
    salario: 12000,
    observacoes: "Responsável pela coordenação de equipes de fiscalização.",
  },
  {
    id: "3",
    nome: "Pedro Oliveira",
    cargo: "Técnico Administrativo",
    status: "inativo",
    email: "pedro.oliveira@tcm.rj.gov.br",
    telefone: "(21) 97777-7777",
    departamento: "Administração",
    dataAdmissao: "2019-06-10",
    salario: 5500,
    observacoes: "Licença médica temporária.",
  },
  {
    id: "4",
    nome: "Ana Costa",
    cargo: "Auditora de Contas",
    status: "ativo",
    email: "ana.costa@tcm.rj.gov.br",
    telefone: "(21) 96666-6666",
    departamento: "Auditoria",
    dataAdmissao: "2017-09-05",
    salario: 15000,
    observacoes: "Especialista em análise de contas públicas.",
  },
  {
    id: "5",
    nome: "Carlos Mendes",
    cargo: "Assessor Jurídico",
    status: "suspenso",
    email: "carlos.mendes@tcm.rj.gov.br",
    telefone: "(21) 95555-5555",
    departamento: "Jurídico",
    dataAdmissao: "2021-02-14",
    salario: 10000,
    observacoes: "Suspenso temporariamente para investigação.",
  },
  {
    id: "6",
    nome: "Fernanda Lima",
    cargo: "Diretora de Planejamento",
    status: "ativo",
    email: "fernanda.lima@tcm.rj.gov.br",
    telefone: "(21) 94444-4444",
    departamento: "Planejamento",
    dataAdmissao: "2015-11-30",
    salario: 18000,
    observacoes: "Responsável pelo planejamento estratégico do tribunal.",
  },
  {
    id: "7",
    nome: "Roberto Alves",
    cargo: "Técnico de TI",
    status: "ativo",
    email: "roberto.alves@tcm.rj.gov.br",
    telefone: "(21) 93333-3333",
    departamento: "Tecnologia da Informação",
    dataAdmissao: "2022-04-18",
    salario: 7000,
    observacoes: "Especialista em infraestrutura e segurança da informação.",
  },
  {
    id: "8",
    nome: "Juliana Ferreira",
    cargo: "Secretária Executiva",
    status: "ativo",
    email: "juliana.ferreira@tcm.rj.gov.br",
    telefone: "(21) 92222-2222",
    departamento: "Secretaria",
    dataAdmissao: "2019-08-22",
    salario: 6000,
    observacoes: "Suporte administrativo à diretoria.",
  },
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const filters: AgentFilters = {
      nome: searchParams.get("nome") || undefined,
      status: (searchParams.get("status") as Agent["status"]) || undefined,
      departamento: searchParams.get("departamento") || undefined,
    };

    let filteredAgents = [...mockAgents];

    // Aplicar filtros
    if (filters.nome) {
      const nomeLower = filters.nome.toLowerCase();
      filteredAgents = filteredAgents.filter((agent) =>
        agent.nome.toLowerCase().includes(nomeLower)
      );
    }

    if (filters.status) {
      filteredAgents = filteredAgents.filter(
        (agent) => agent.status === filters.status
      );
    }

    if (filters.departamento) {
      const deptLower = filters.departamento.toLowerCase();
      filteredAgents = filteredAgents.filter((agent) =>
        agent.departamento.toLowerCase().includes(deptLower)
      );
    }

    // Simular delay de rede
    await new Promise((resolve) => setTimeout(resolve, 300));

    return NextResponse.json(filteredAgents);
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar agentes", details: error },
      { status: 500 }
    );
  }
}

