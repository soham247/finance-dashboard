# Finance Dashboard

A clean, modern, and fully responsive finance dashboard built with React, Vite, Tailwind CSS, and Zustand. This application provides a comprehensive overview of financial data, including transaction management, interactive visualizations, simulated role-based access control, and actionable insights.

---

## Overview of Approach

The development of this dashboard prioritizes **clean architecture**, **reusability**, and **performant state management**. 

To hit these goals, the architecture utilizes:
- **Vite & React (TypeScript)**: For a fast, strictly-typed, and robust development environment.
- **Code Splitting & Lazy Loading**: Optimizes initial load performance using React `Suspense` and `lazy()` extensively for heavy views and components (Charts, Insights, Transactions).
- **Zustand**: A lightweight, un-opinionated state management solution used to handle global states such as the transactions list, current active role, and filtering options efficiently across the app.
- **shadcn/ui & Tailwind CSS v4**: For highly customizable, accessible, and beautiful UI components out of the box, ensuring the dashboard looks professional and consistent.
- **Recharts**: For creating interactive, data-driven SVG charts (spending breakdowns and balance trends).

---

## Features

This application hits all the core requirements and includes several enhancements. The architecture accurately maps to the core sections defined in `App.tsx`:

### 1. Navbar & Role Management
- Provides top-level navigation and hosts the **Basic Role-Based UI (RBAC Simulation)**.
- **Viewer Role**: Read-only access to the data structure and charts.
- **Admin Role**: Unlocks UI actions within the Transactions view allowing the user to add, edit, or delete transactions.

### 2. Overview Section
- Includes dynamic **Summary Cards** calculating live stats from the global state:
  - **Total Balance**: Summaries accompanied by a visual progress bar.
  - **Total Income**: Monitors total inflow and the number of income sources.
  - **Total Expenses**: Tracks total expenditure with monthly comparisons.

### 3. Trends Visualizations
- Interactive module split into sub-sections to analyze spending habits over time.
- **Balance Trends**: Displays a visual flow of the user's total balance.
- **Spending Trends**: Contains categorical visualizations breaking down spending by defined categories.

### 4. Actionable Insights 
- A dedicated insights panel showing simple, automatically generated observations from the data.
- **Monthly Comparison**: Comparisons of monthly spending habits.
- **Highest Spending Category**: Easily highlights areas where expenditure is highest.
- **Goals/Observations**: Notes on savings rate and automated on-track goals.

### 5. Transactions Section
- A comprehensive data table for viewing history (Date, Category, Description, Amount).
- **Responsive Layout**: Transforms into touch-friendly cards on smaller screens with customized empty states.
- **Filtering & Search**: Real-time text-based search (by category/description) and type filtering (e.g., all, income, expense).
- **CRUD Operations**: Admins can interactively edit, delete, and add new transactions via modals.

---

## Setup Instructions

To run this application locally on your machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd finance-dashboard
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View the Dashboard**:
   Open your browser and navigate to the local URL provided in your terminal (usually `http://localhost:5173`).
