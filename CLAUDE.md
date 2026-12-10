# FinTrack - Personal Finance Tracker

Academic project for Mobile Application Development.

## Tech Stack
- React Native + Expo (SDK 58)
- TypeScript
- React Navigation Native Stack
- No backend, no auth, no database, no external APIs
- All data is demo/in-memory only

## Design Direction
Premium fintech aesthetic inspired by Revolut/Monzo with Liquid Glass elements:
- Dark Mode only
- Very dark navy background
- Subtle transparency cards
- Elegant gradients
- Green for income, coral for expenses
- Modern typography
- Minimalist icons
- Elegant charts
- Rounded corners
- Consistent spacing
- Subtle microinteractions

## Screens (5 total)
1. **Dashboard** - Overview with balance, recent transactions, quick actions
2. **Expenses** - List with search/filter, add/edit/delete
3. **Add/Edit Expense** - Form with 3+ validated fields, inline errors
4. **Expense Details** - View transaction details
5. **Statistics** - Charts and analytics

## Academic Requirements Checklist
- [ ] 4+ screens with Stack Navigator
- [ ] Navigation configured in App.tsx
- [ ] Parameter passing between screens
- [ ] FlatList with add/edit/delete
- [ ] Form with 3+ validated fields + inline errors
- [ ] Search/filter computed from state
- [ ] At least one useEffect with dependencies
- [ ] 3+ custom components with typed props
- [ ] Centralized theme (colors, spacing)
- [ ] Folder structure: components, features, navigation, theme

## Development Rules
- TypeScript throughout
- Simple, organized code
- Reusable components
- No Expo Router (use React Navigation)
- No unnecessary dependencies
- No package version changes without approval
- No pseudocode
- All buttons functional
- Prioritize UX/UI without compromising academic requirements

## Project Structure
```
src/
├── components/       # Reusable UI components (Button, Card, Input, etc.)
├── features/         # Feature-based modules
│   ├── dashboard/
│   ├── expenses/
│   └── statistics/
├── navigation/       # Navigation configuration
├── theme/           # Centralized design tokens
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   └── index.ts
├── types/           # Shared TypeScript types
├── hooks/           # Custom hooks
├── utils/           # Utility functions
└── data/            # Demo/mock data
```

## Commands
```bash
npx expo start          # Start dev server
npx expo lint           # Lint
npx tsc --noEmit        # Typecheck
npx expo-doctor         # Diagnose issues
```

Run lint and typecheck before declaring any task done.