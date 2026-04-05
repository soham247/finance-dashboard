import { subDays, formatISO } from "date-fns"
import type { Transaction } from "../types"

export const generateMockData = (): Transaction[] => {
  const today = new Date()
  return [
    {
      id: "1",
      date: formatISO(subDays(today, 1)),
      amount: 2500,
      category: "Salary",
      type: "income",
      description: "Monthly Salary",
    },
    {
      id: "2",
      date: formatISO(subDays(today, 2)),
      amount: 520,
      category: "Lifestyle",
      type: "expense",
      description: "Entertainment subscriptions",
    },
    {
      id: "3",
      date: formatISO(subDays(today, 3)),
      amount: 168,
      category: "Transport",
      type: "expense",
      description: "Gasoline and commute costs",
    },
    {
      id: "4",
      date: formatISO(subDays(today, 5)),
      amount: 284,
      category: "Lifestyle",
      type: "expense",
      description: "Leisure activities and outings",
    },
    {
      id: "5",
      date: formatISO(subDays(today, 10)),
      amount: 216,
      category: "Housing",
      type: "expense",
      description: "Electricity and home utility charges",
    },
    {
      id: "6",
      date: formatISO(subDays(today, 12)),
      amount: 600,
      category: "Lifestyle",
      type: "expense",
      description: "Hobbies, events, and recreation",
    },
    {
      id: "7",
      date: formatISO(subDays(today, 15)),
      amount: 500,
      category: "Freelance",
      type: "income",
      description: "Freelance project payment",
    },
    {
      id: "8",
      date: formatISO(subDays(today, 18)),
      amount: 300,
      category: "Transport",
      type: "expense",
      description: "Ride share and local travel",
    },
    {
      id: "9",
      date: formatISO(subDays(today, 22)),
      amount: 420,
      category: "Housing",
      type: "expense",
      description: "Home maintenance and essentials",
    },
    {
      id: "10",
      date: formatISO(subDays(today, 25)),
      amount: 300,
      category: "Housing",
      type: "expense",
      description: "Monthly rent",
    },
  ]
}
