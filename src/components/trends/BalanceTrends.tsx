import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { ChartContainer, type ChartConfig } from "../ui/chart"

function BalanceTrends() {
  const monthlyBalances = [
    { month: "Nov", balance: 800 },
    { month: "Dec", balance: 400 },
    { month: "Jan", balance: 700 },
    { month: "Feb", balance: 1100 },
    { month: "Mar", balance: 800 },
    { month: "Apr", balance: 692 },
  ]
  const chartConfig = {
    balance: {
      label: "Balance",
      color: "var(--accent)",
    }
  } satisfies ChartConfig
  return (
    <Card className="w-full md:w-2/3 mb-8 md:mb-0">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Balance Trend</CardTitle>
        <CardDescription>Last 6 months performance analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={monthlyBalances}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" />
            <Bar dataKey="balance" fill="var(--chart-2)" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default BalanceTrends
