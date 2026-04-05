import { TrendingDown, TrendingUp, Wallet } from "lucide-react"
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card"
import { Progress } from "./ui/progress"
import { Badge } from "./ui/badge"
import { useFinanceStore } from "@/store/useFinancecStore"

function Overview() {
  const { getTotalBalance, getTotalIncome, getTotalExpense, getIncomeSourceCount } = useFinanceStore()

  const totalBalance = getTotalBalance()
  const totalIncome = getTotalIncome()
  const totalExpense = getTotalExpense()
  const incomeSourceCount = getIncomeSourceCount()
  
  const balancePercentage = Math.min(
    Math.max((totalBalance / (totalIncome + totalExpense)) * 100, 0),
    100
  )
  return (
    <section className="container mt-8">
        <h2 className="text-3xl font-semibold mb-1">Overview</h2>
        <p className="text-muted-foreground">A curated analysis of your financial data.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* Total Balance Card */}
            <Card className="">
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider flex items-center justify-between">
                    <h4>Total Balance</h4>
                    <Wallet size={20} />
                </CardTitle>
                <CardContent className="flex justify-between">
                    <p className="text-2xl font-bold">${totalBalance.toFixed(2)}</p>
                    <Badge variant="success" className="mt-2">+5%</Badge>
                </CardContent>
                <CardFooter>
                    <Progress value={balancePercentage} className="w-full h-1.5" />
                </CardFooter>
            </Card>

            {/* Total Income Card */}
            <Card className="">
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider flex items-center justify-between">
                    <h4>Total Income</h4>
                    <TrendingUp size={20} className="ml-2 text-green-500" />
                </CardTitle>
                <CardContent>
                    <p className="text-2xl font-bold">${totalIncome.toFixed(2)}</p>
                </CardContent>
                <CardFooter>
                    <p className="text-green-600">Steady inflow across {incomeSourceCount} sources.</p>
                </CardFooter>
            </Card>

            {/* Total Expense Card */}
            <Card className="">
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider flex items-center justify-between">
                    <h4>Total Expense</h4>
                    <TrendingDown size={20} className="ml-2 text-red-500" />
                </CardTitle>
                <CardContent>
                    <p className="text-2xl font-bold">${totalExpense.toFixed(2)}</p>
                </CardContent>
                <CardFooter>
                    <p className="text-red-600">12% less than last month</p>
                </CardFooter>
            </Card>
        </div>
    </section>
  )
}

export default Overview