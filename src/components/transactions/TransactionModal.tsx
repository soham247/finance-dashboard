import { useState } from "react"
import { useFinanceStore } from "@/store/useFinancecStore"
import type { TransactionType } from "@/types"

function TransactionModal({
  onClose,
  editId,
}: {
  isOpen: boolean
  onClose: () => void
  editId: string | null
}) {
  const { transactions, addTransaction, updateTransaction } = useFinanceStore()
  const editData = editId ? transactions.find((t) => t.id === editId) : null

  const [date, setDate] = useState(
    editData
      ? editData.date.split("T")[0]
      : new Date().toISOString().split("T")[0]
  )
  const [amount, setAmount] = useState(
    editData ? editData.amount.toString() : ""
  )
  const [category, setCategory] = useState(editData ? editData.category : "")
  const [description, setDescription] = useState(
    editData ? editData.description : ""
  )
  const [type, setType] = useState<TransactionType>(
    editData ? editData.type : "expense"
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || !category || !date) return

    const isoDate = new Date(date).toISOString()

    const payload = {
      date: isoDate,
      amount: parseFloat(amount),
      category,
      type,
      description,
    }

    if (editId) {
      updateTransaction(editId, payload)
    } else {
      addTransaction(payload)
    }

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md animate-in overflow-hidden rounded-xl border bg-background shadow-lg duration-200 zoom-in-95 fade-in">
        <div className="border-b p-6">
          <h2 className="text-xl font-semibold">
            {editId ? "Edit Transaction" : "Add Transaction"}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="space-y-2">
            <label className="text-sm leading-none font-medium">Type</label>
            <select
              className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm leading-none font-medium">Amount</label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm leading-none font-medium">Category</label>
            <input
              type="text"
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Groceries"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm leading-none font-medium">
              Description
            </label>
            <input
              type="text"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional note"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm leading-none font-medium">Date</label>
            <input
              type="date"
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {editId ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TransactionModal
