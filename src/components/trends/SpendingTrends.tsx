import { BusFront, House, HouseHeart } from "lucide-react"
import { useMemo } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { Progress } from "../ui/progress"
import { Button } from "../ui/button"
import { useFinanceStore } from "@/store/useFinancecStore"

function SpendingTrends() {
  const transactions = useFinanceStore((state) => state.transactions)

  const data = useMemo(() => {
    const categoryIcons: Record<string, typeof HouseHeart> = {
      lifestyle: HouseHeart,
      housing: House,
      transport: BusFront,
    }

    const expensesByCategory = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce<Record<string, number>>((accumulator, transaction) => {
        const category = transaction.category.trim()
        accumulator[category] = (accumulator[category] ?? 0) + transaction.amount
        return accumulator
      }, {})

    const totalExpense = Object.values(expensesByCategory).reduce(
      (sum, amount) => sum + amount,
      0
    )

    return Object.entries(expensesByCategory)
      .map(([category, amount]) => {
        const percentage = totalExpense > 0 ? (amount / totalExpense) * 100 : 0
        const icon = categoryIcons[category.toLowerCase()] ?? HouseHeart

        return {
          category,
          icon,
          amount,
          percentage,
        }
      })
      .sort((left, right) => right.amount - left.amount)
  }, [transactions])

  return (
    <Card className="w-full md:w-1/3 ">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Spending</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-center text-muted-foreground">No expenses recorded yet.</p>
        ) : (
          data.map((item, index) => (
            <div key={index} className="mb-6 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="bg-muted p-2 rounded-xl">
                    <item.icon />
                  </div>
                  <div>
                    <p className="font-semibold">{item.category}</p>
                    <p className="text-xs text-muted-foreground font-semibold">
                      {item.percentage.toFixed(0)}% of total
                    </p>
                  </div>
                </div>
                <p className="font-semibold md:text-lg">${item.amount.toFixed(2)}</p>
              </div>
              <Progress value={item.percentage} className="w-full h-1.5" />
            </div>
          ))
        )}
      </CardContent>
      <CardFooter className={`${data.length > 0 ? '' : 'hidden'} justify-center`}>
        <Button
        variant='outline'
        className="uppercase text-muted-foreground font-semibold px-8"
        >
          Download Full Report
        </Button>
      </CardFooter>
    </Card>
  )
}

export default SpendingTrends
