import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, Transaction } from '../types';
import { generateMockData } from '../utils/generateMockData';

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  
  // Actions
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Omit<Transaction, 'id'>) => void;
  getTotalIncome: () => number;
  getTotalExpense: () => number;
  getTotalBalance: () => number;
  getIncomeSourceCount: () => number;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: generateMockData(),
      role: 'admin',
      
      getTotalIncome: () => {
        const state = get();
        return state.transactions
          .filter((t) => t.type === "income")
          .reduce((sum, t) => sum + t.amount, 0);
      },
      
      getTotalExpense: () => {
        const state = get();
        return state.transactions
          .filter((t) => t.type === "expense")
          .reduce((sum, t) => sum + t.amount, 0);
      },
      
      getTotalBalance: () => {
        const state = get();
        const income = state.getTotalIncome();
        const expense = state.getTotalExpense();
        return income - expense;
      },
      
      getIncomeSourceCount: () => {
        const state = get();
        return state.transactions.filter((t) => t.type === "income").length;
      },
      
      addTransaction: (transaction) =>
        set((state) => {
          if (state.role !== 'admin') return state;
          return {
            transactions: [{ ...transaction, id: crypto.randomUUID() }, ...state.transactions],
          };
        }),
        
      updateTransaction: (id, updatedTransaction) =>
        set((state) => {
          if (state.role !== 'admin') return state;
          return {
            transactions: state.transactions.map((t) =>
              t.id === id ? { ...t, ...updatedTransaction } : t
            ),
          };
        }),
        
      deleteTransaction: (id) =>
        set((state) => {
          if (state.role !== 'admin') return state;
          return {
            transactions: state.transactions.filter((t) => t.id !== id),
          };
        }),
        
      setRole: (role) => set({ role }),
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
