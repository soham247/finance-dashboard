import { Suspense, lazy } from "react"
import Navbar from "./components/Navbar"
import Overview from "./components/Overview"

const Insights = lazy(() => import("./components/Insights"))
const BalanceTrends = lazy(() => import("./components/trends/BalanceTrends"))
const SpendingTrends = lazy(() => import("./components/trends/SpendingTrends"))
const Transactions = lazy(() => import("./components/transactions/Transactions"))

export function App() {
  return (
    <>
      <Navbar />
      <Overview />

      <section className="md:flex md:items-start container gap-8">
        <Suspense fallback={<div className="text-center mt-8">Loading balance trends...</div>}>
          <BalanceTrends />
        </Suspense>
        <Suspense fallback={<div className="text-center mt-8">Loading spending trends...</div>}>
          <SpendingTrends />
        </Suspense>
      </section>

      <Suspense fallback={<div className="text-center mt-8">Loading insights...</div>}>
        <Insights />
      </Suspense>

      <Suspense fallback={<div className="text-center mt-8">Loading transactions...</div>}>
        <Transactions />
      </Suspense>
    </>
  )
}

export default App
