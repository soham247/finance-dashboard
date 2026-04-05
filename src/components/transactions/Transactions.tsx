import { useFinanceStore } from "@/store/useFinancecStore"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import { Badge } from "../ui/badge"
import { Edit, Ellipsis, Plus, Trash2 } from "lucide-react"
import { Button } from "../ui/button"
import { useMemo, useState } from "react"
import type { TransactionType } from "@/types"
import TransactionModal from "./TransactionModal"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogDescription,
} from "../ui/alert-dialog"
import { Card } from "../ui/card"

function Transactions() {
  const { role, transactions, deleteTransaction } = useFinanceStore()

  const [filterType, setFilterType] = useState<TransactionType | "all">("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filteredAndSorted = useMemo(() => {
    return transactions
      .filter((t) => filterType === "all" || t.type === filterType)
      .filter((t) =>
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
  }, [transactions, filterType, searchTerm])

  const transactionToDelete = useMemo(
    () => transactions.find((transaction) => transaction.id === deleteId),
    [transactions, deleteId]
  )

  const openAddModal = () => {
    setEditId(null)
    setIsModalOpen(true)
  }

  const openEditModal = (id: string) => {
    setEditId(id)
    setIsModalOpen(true)
  }

  return (
    <section className="container mb-20">
      <div className="mb-4 space-y-4 rounded-t-lg bg-background px-6 py-8 md:flex md:items-center md:justify-between">
        <div>
          <h5 className="text-2xl font-bold">Recent Transactions</h5>
          <p className="text-muted-foreground">
            Manage your latest activity and history.
          </p>
        </div>
        <div className="flex items-start md:items-center justify-end gap-4">
          {/* Search */}
          <div>
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-4 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
            {/* Filters */}
            <Select
              value={filterType}
              onValueChange={(value) =>
                setFilterType(value as TransactionType | "all")
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent position="popper">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="secondary"
              className="ml-auto"
              onClick={openAddModal}
            >
              <Plus className="mr-2" />
              <span>Add</span>
              <span className="hidden md:block">Transactions</span>
            </Button>
          </div>
        </div>
      </div>
      <Table className="hidden rounded-b-lg bg-background text-center shadow-lg md:table">
        <TableCaption className="cursor-pointer uppercase">
          {filteredAndSorted.length > 0
            ? `View all transactions`
            : "No transactions found"}
        </TableCaption>
        <TableHeader className="bg-secondary">
          <TableRow className="text-lg uppercase">
            <TableHead className="text-center font-bold text-muted-foreground">
              Date
            </TableHead>
            <TableHead className="text-center font-bold text-muted-foreground">
              Category
            </TableHead>
            <TableHead className="text-center font-bold text-muted-foreground">
              Description
            </TableHead>
            <TableHead className="text-center font-bold text-muted-foreground">
              Amount
            </TableHead>
            {role === "admin" && (
              <TableHead className="text-center font-bold text-muted-foreground"></TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredAndSorted.map((txn) => (
            <TableRow key={txn.id} className="font-semibold">
              <TableCell className="p-4">
                {new Date(txn.date).toDateString()}
              </TableCell>
              <TableCell className="p-4">
                <Badge variant="secondary">{txn.category}</Badge>
              </TableCell>
              <TableCell className="p-4">{txn.description}</TableCell>
              <TableCell
                className={`p-4 ${txn.type === "income" ? "text-green-500" : "text-red-500"}`}
              >
                ${txn.amount.toFixed(2)}
              </TableCell>
              {role === "admin" && (
                <TableCell className="p-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="rounded-xl bg-accent px-2 py-2">
                      <Ellipsis size={20} className="text-muted-foreground" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem
                        onClick={() => openEditModal(txn.id)}
                        className="hover:text-primary"
                      >
                        <Edit /> <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() => {
                          setDeleteId(txn.id)
                          setIsDeleteDialogOpen(true)
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 /> <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="space-y-4 md:hidden">
        {filteredAndSorted.length === 0 ? (
          <p className="text-center text-sm font-medium text-muted-foreground uppercase py-8">
            No transactions found
          </p>
        ) : (
          filteredAndSorted.map((txn) => (
            <Card key={txn.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <Badge variant="secondary" className="w-fit">
                    {txn.category}
                  </Badge>
                  <span className="font-semibold">{txn.description}</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(txn.date).toDateString()}
                  </span>
                </div>
                <div className="flex flex-col items-end justify-between self-stretch">
                  <span
                    className={`font-semibold ${txn.type === "income" ? "text-green-500" : "text-red-500"
                      }`}
                  >
                    ${txn.amount.toFixed(2)}
                  </span>
                  {role === "admin" && (
                    <DropdownMenu>
                      <DropdownMenuTrigger className="rounded-xl bg-accent px-2 py-1">
                        <Ellipsis size={20} className="text-muted-foreground" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => openEditModal(txn.id)}
                          className="hover:text-primary"
                        >
                          <Edit /> <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => {
                            setDeleteId(txn.id)
                            setIsDeleteDialogOpen(true)
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 /> <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {isModalOpen && (
        <TransactionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editId={editId}
        />
      )}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          setIsDeleteDialogOpen(open)
          if (!open) {
            setDeleteId(null)
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete
              {transactionToDelete
                ? ` ${transactionToDelete.category}`
                : " this transaction"}
              .
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (deleteId) {
                  deleteTransaction(deleteId)
                }
                setIsDeleteDialogOpen(false)
                setDeleteId(null)
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}

export default Transactions
