import { useTheme } from "./theme-provider"
import { Sun, Moon, ShieldUser, User } from "lucide-react"
import { Button } from "./ui/button"
import { useFinanceStore } from "@/store/useFinancecStore"

function Navbar() {
  const { theme, setTheme } = useTheme()
  const { role, setRole } = useFinanceStore()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const toggleRole = () => {
    setRole(role === "admin" ? "viewer" : "admin")
  }

  return (
    <div className="flex items-center justify-between border-b px-4 py-4 bg-background">
      <h1 className="text-lg font-bold">FinDash</h1>
      <div className="flex items-center justify-center gap-2">
        <Button onClick={toggleRole} className="px-4">
          <span>{role === "admin" ? <ShieldUser /> : <User />}</span>
          <span>{role.charAt(0).toUpperCase() + role.slice(1)}</span>
        </Button>

        <Button variant="ghost" onClick={toggleTheme}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
      </div>
    </div>
  )
}

export default Navbar
