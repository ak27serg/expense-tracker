# Expense Tracker

A personal finance app built with Next.js to track, categorize, and analyze your spending.

## Features

- **Dashboard** — Overview of your finances with summary cards and recent expenses
- **Expense Management** — Add, edit, and delete expenses with date, amount, category, and description
- **Filtering & Search** — Filter expenses by date range, category, or keyword
- **Analytics** — Spending charts, category breakdown with percentages, monthly trends, and month-over-month comparison
- **Local Storage** — All data is stored in the browser, no backend required

## Categories

Food, Transportation, Entertainment, Shopping, Bills, Other

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) — charts and data visualization
- [date-fns](https://date-fns.org/) — date formatting
- [Lucide React](https://lucide.dev/) — icons

## Getting Started

```bash
# Install dependencies
yarn install

# Run the development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Dashboard
│   ├── add/page.tsx      # Add expense form
│   ├── expenses/page.tsx # Expenses list with filters
│   └── analytics/page.tsx# Analytics & charts
├── components/           # Reusable UI components
├── hooks/
│   └── useExpenses.ts    # Expense state management
├── lib/
│   ├── storage.ts        # localStorage persistence
│   └── utils.ts          # Formatting & calculation helpers
└── types/
    └── expense.ts        # TypeScript types & constants
```

## Build

```bash
yarn build
yarn start
```
