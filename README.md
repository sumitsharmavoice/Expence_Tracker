# Expense Tracker

A clean, functional expense tracking application built with modern web technologies.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **State Management**: Redux Toolkit + Redux Persist
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Features

- **Dashboard** — View total expenses at a glance with a summary card
- **Add Expense** — Submit expenses with category selection, amount, and description
- **Delete Expense** — Remove any expense from the list instantly
- **Persistent Data** — All data is saved to localStorage and survives page refreshes
- **Form Validation** — Prevents negative amounts and empty fields
- **Loading States** — Button disables with a spinner during submission
- **Responsive Design** — Works on mobile, tablet, and desktop

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [https://expence-tracker-eta-hazel.vercel.app/](https://expence-tracker-eta-hazel.vercel.app/) to view the application.

## Project Structure

```
expense-tracker/
├── app/
│   ├── layout.js          # Root layout with Redux Provider
│   ├── page.js            # Main dashboard page
│   └── globals.css        # Global styles
├── components/
│   ├── Summary.js         # Total expenses display
│   ├── ExpenseForm.js     # Add expense form
│   └── ExpenseList.js     # Expense list with delete
├── store/
│   ├── index.js           # Redux store config with persist
│   ├── Providers.js       # Client-side Redux provider wrapper
│   └── features/
│       └── expenseSlice.js # Expense actions and reducers
└── lib/
    └── utils.js           # Utility functions
```

## Deployment

This project is optimized for deployment on Vercel:

```bash
npm run build
```

Simply connect your GitHub repository to Vercel for automatic deployments.
