# TCMRio Admin - Painel Administrativo

Painel administrativo de agentes públicos desenvolvido como desafio técnico para o Tribunal de Contas do Município do Rio de Janeiro (TCMRio), voltado à visualização e gestão de dados de agentes públicos.

## 📋 Sobre o Projeto

Esta aplicação oferece uma interface moderna, responsiva e acessível para:

- Visualização de agentes públicos em formato de tabela
- Filtragem e busca por nome ou status
- Visualização de detalhes através de modais
- Autenticação de usuários
- Estatísticas em tempo real (total, ativos, inativos, suspensos)

## 🚀 Tecnologias

- **React 19** + **Next.js 16** + **TypeScript**
- **Tailwind CSS** para estilização
- **Radix UI** para componentes acessíveis (Dialog, Select, Tooltip)
- **React Query** (@tanstack/react-query) para gerenciamento de estado e cache
- **Axios** para requisições HTTP
- **NextAuth.js** para autenticação
- **Sonner** para notificações toast
- **Motion** para animações suaves
- **Lucide React** para ícones
- **Jest** + **Testing Library** para testes

## 📦 Instalação

Instale as dependências usando pnpm:

```bash
pnpm install
```

## 🛠️ Comandos Disponíveis

### Desenvolvimento

Inicia o servidor de desenvolvimento:

```bash
pnpm dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000)

### Build

Gera a build de produção:

```bash
pnpm build
```

### Produção

Inicia o servidor de produção (após o build):

```bash
pnpm start
```

### Testes

Executa os testes:

```bash
pnpm test
```

Executa os testes em modo watch:

```bash
pnpm test:watch
```

Executa os testes com cobertura:

```bash
pnpm test:coverage
```

### Lint

Executa o linter:

```bash
pnpm lint
```

## 🔐 Autenticação

O sistema possui autenticação simulada. Use as seguintes credenciais para teste:

- **Admin:** `admin@tcm.rj.gov.br` / `admin123`
- **Usuário:** `user@tcm.rj.gov.br` / `user123`

## 📁 Estrutura do Projeto

```
src/
├── app/              # Rotas e páginas (App Router)
│   ├── api/          # API routes
│   ├── login/        # Página de login
│   └── painel/       # Página principal do painel
├── components/
│   ├── custom/       # Componentes customizados
│   └── ui/           # Componentes base (Radix UI)
├── hooks/            # Custom hooks
├── lib/              # Utilitários e configurações
├── types/            # Definições de tipos
└── styles/           # Estilos globais
```

## 🎨 Funcionalidades

- ✅ Listagem de agentes públicos em tabela responsiva
- ✅ Filtros por nome e status
- ✅ Modal com detalhes do agente
- ✅ Estatísticas em tempo real
- ✅ Autenticação com proteção de rotas
- ✅ Notificações toast para feedback
- ✅ Animações suaves
- ✅ Design responsivo
- ✅ Testes unitários

## 📝 Licença

Este projeto é público.
