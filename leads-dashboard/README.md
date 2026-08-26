# Leads Dashboard — Dynamics 365

Dashboard executivo para acompanhamento de Leads do Microsoft Dynamics 365 CRM,
construído com React + TypeScript + Material UI + Recharts + Axios.

## Funcionalidades

- KPIs: total de leads, novos no mês, crescimento mensal, distribuição por
  status/proprietário/cidade/país, série diária de criação.
- Gráficos: linha (leads/dia), barras (por proprietário), pizza (por status),
  barras horizontais (top cidades) e heatmap de evolução mensal.
- Filtros: data inicial/final, cidade, país, proprietário, status e busca textual.
- Tabela: ordenação por coluna, filtro por coluna, paginação, exportação Excel/CSV.
- Integração com a Web API do Dynamics 365, com paginação automática via
  `@odata.nextLink` e cache local por TTL (sessionStorage).
- Tema claro/escuro com persistência local.

## Estrutura

```
src/
  components/   # UI: layout, kpi, charts, filters, table, common
  pages/        # Dashboard.tsx (página principal)
  services/     # authService, dynamicsApi, leadService, cacheService
  hooks/        # useLeads, useLeadFilters, useThemeMode
  types/        # Lead, LeadFilters, LeadKpis
  utils/        # kpiUtils, exportUtils, dateUtils, formatters
```

## Configuração

1. Copie `.env.example` para `.env` e preencha:
   - `VITE_DYNAMICS_API_URL`: URL do ambiente Dynamics 365 (ex: `https://sua-org.crm.dynamics.com`).
   - `VITE_DYNAMICS_API_VERSION`: versão da Web API (padrão `v9.2`).
   - `VITE_DYNAMICS_BEARER_TOKEN`: token OAuth Bearer para testes locais. Em
     produção, integre com MSAL/Azure AD e chame `setAccessToken()` do
     `src/services/authService.ts` após o login.
   - `VITE_CACHE_TTL_MINUTES`: tempo de vida do cache local (minutos).

2. Instale as dependências e rode o projeto:

```bash
npm install
npm run dev
```

3. Build de produção:

```bash
npm run build
npm run preview
```

## Autenticação com Dynamics 365

Este projeto assume que o token Bearer é obtido externamente (ex: via MSAL.js
com um app registrado no Azure AD, escopo `https://<org>.crm.dynamics.com/.default`).
Para produção, substitua o conteúdo de `authService.ts` pela lógica real de
aquisição/renovação de token.
