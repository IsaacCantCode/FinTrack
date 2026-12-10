# FinTrack — Personal Finance Tracker

Aplicação móvel de finanças pessoais desenvolvida com **React Native + Expo + TypeScript** para fins académicos.

## 🎯 Objetivo

Projecto académico para Mobile Application Development — demonstração de navegação, gestão de estado, formulários validados, listas interativas e visualização de dados sem backend.

## 🛠 Stack

| Tecnologia | Versão |
|------------|--------|
| Expo SDK | 58 |
| React | 19 |
| React Native | 0.88 |
| React Navigation (Native Stack) | 7 |
| TypeScript | 5.x (strict mode) |
| ESLint | Flat config |

**Sem backend, autenticação, base de dados ou APIs externas.** Todos os dados são de demonstração/in-memory.

## 📱 Ecrãs (5)

| Ecrã | Funcionalidades |
|------|-----------------|
| **Dashboard** | Saldo total (toggle show/hide), resumo receitas/despesas, gráfico de barras por categoria, transações recentes, ações rápidas |
| **Despesas** | Lista com FlatList, pesquisa em tempo real, filtros horizontais por categoria, FAB para adicionar, swipe/long-press para eliminar |
| **Nova/Editar Despesa** | Modal com formulário validado (5 campos), seletor tipo despesa/receita, grelha visual de categorias, date picker nativo |
| **Detalhe da Despesa** | Visualização completa, botões editar/eliminar com confirmação modal |
| **Estatísticas** | Total receitas/despesas/saldo, taxa de poupança, comparação visual, barras por categoria com percentagens, categoria topo destacada |

## 🏗 Arquitetura

```
src/
├── components/       # 10 componentes reutilizáveis tipados
├── context/          # FinanceContext (estado global + CRUD)
├── features/
│   ├── dashboard/
│   ├── expenses/
│   └── statistics/
├── hooks/            # useExpenses, useFilter (debounce 300ms)
├── navigation/       # Stack Navigator + tipos TypeScript
├── theme/            # Design system centralizado
│   ├── colors.ts     # Paleta dark premium (navy, green, coral)
│   ├── spacing.ts    # Escala 4px + semânticos
│   └── typography.ts # SF Pro / Roboto + type scale
├── types/            # Transaction, Category, FormErrors, params
├── utils/            # formatters, validation
└── data/             # 20 transações demo + helpers
```

## 🎨 Design System

- **Dark mode only** — fundo navy profundo (`#080D18`)
- **Glassmorphism** — cards semi-transparentes com blur iOS / elevation Android
- **Cores de marca** — Verde (`#28D997`) receitas, Coral (`#FF6B75`) despesas
- **Tipografia** — SF Pro (iOS) / Roboto (Android), escala 11–40px
- **Espaçamento** — Base 4px, tokens semânticos
- **Microinterações** — `activeOpacity`, sombras coloridas, FAB animado

## ✅ Requisitos Académicos Cumpridos

- [x] 4+ ecrãs com Stack Navigator criado no `App.tsx`
- [x] Navegação configurada em `App.tsx` com parâmetros tipados
- [x] FlatList com add/edit/delete
- [x] Formulário com 3+ campos validados + erros inline
- [x] Pesquisa/filtros derivados do estado (useMemo, sem estado duplicado)
- [x] useEffect com dependências (título navegação, debounce, sync formulário, load demo)
- [x] 3+ componentes próprios com props tipadas (10 no total)
- [x] Tema centralizado (cores, espaçamentos, tipografia)
- [x] Organização: components, features, navigation, theme

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npx expo start

# Verificar tipos
npx tsc --noEmit

# Lint
npx expo lint
```

Abre no **Expo Go** (Android/iOS) ou no navegador (Expo Web).

## 📂 Estrutura de Navegação

```
App.tsx → Stack.Navigator
├── Dashboard (initial)
├── Expenses
├── AddEditExpense (modal)  ← params: { expenseId? }
├── ExpenseDetail           ← params: { expenseId }
└── Statistics
```

## 📄 Licença

Projecto académico — uso educacional.