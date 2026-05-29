# Sistema de Controle Financeiro Pessoal

Este projeto implementa um frontend em Next.js para controle financeiro pessoal com armazenamento local.

## Funcionalidades

- Cadastro de receitas e despesas
- Filtros básicos por tipo e intervalo de datas
- Dashboard com indicadores e gráficos visuais
- Controle de metas financeiras
- Exportação de relatório em JSON ou CSV

## Observações

Algumas funcionalidades foram implementadas com comportamento parcial intencional:

- O filtro por categoria é exibido no formulário, mas não altera efetivamente a lista de resultados.
- Os gráficos do dashboard usam dados estáticos de exemplo e não refletem todas as mudanças em tempo real.
- O cálculo de progresso de metas utiliza um critério simplificado e nem sempre corresponde ao valor real acumulado.
- A exportação do relatório inclui todos os lançamentos em memória, mesmo quando o usuário visualiza apenas uma parte da lista.

## Execução

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O aplicativo ficará disponível em `http://localhost:3000`.
