import { ArrowRight, HouseHeart, Sparkles, TrendingDown } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardAction, CardContent, CardTitle } from "./ui/card"
import { Progress } from "./ui/progress"

function Insights() {
    return (
        <section className="container grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* Monthly Comparison Card */}
            <Card className="bg-muted relative">
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider">Monthly Comparison</CardTitle>
                <CardContent>
                    <p className="text-2xl font-semibold">You spent $420 less than in March.</p>
                    <p className="text-muted-foreground">Optimizing your spending habits can lead to significant savings this quarter.</p>
                </CardContent>
                <CardAction className="px-6">
                    <Button variant='outline' >
                        <span>View Details</span>
                        <ArrowRight className="ml-2" />
                    </Button>
                </CardAction>
                <TrendingDown size={320} className="absolute -bottom-24 -right-8 opacity-10" />
            </Card>

            {/* Highest Category Card */}
            <Card>
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider">Highest Category</CardTitle>
                <CardContent>
                    <h5 className="text-3xl font-semibold flex gap-4 items-center">
                        <span className="p-2 bg-accent rounded-xl"><HouseHeart size={20} /></span>
                        <span>Lifestyle</span>
                    </h5>
                    <p className="text-muted-foreground mt-4">Includes entertainment, subscriptions, and leisure activities.</p>
                </CardContent>
                <CardAction className="px-6">
                    <p className="text-muted-foreground"><span className="text-foreground text-2xl font-semibold">$1404 </span>/ month</p>
                    <p className="text-green-600 text-sm">2% less than avg</p>
                </CardAction>
            </Card>

            {/* Observation Card */}
            <Card>
                <CardTitle className="text-sm md:text-md text-muted-foreground uppercase px-6 tracking-wider">On Track</CardTitle>
                <CardContent>
                    <h5 className="text-3xl font-semibold flex gap-4 items-center">
                        <span className="p-2 bg-accent rounded-xl"><Sparkles size={20} /></span>
                        <span>Automated Savings</span>
                    </h5>
                    <p className="text-muted-foreground mt-4">You are on track to hit your Trip savings goal <span className="text-green-600 font-semibold">2 months early</span> at your current savings rate.</p>
                </CardContent>
                <CardAction className="px-6 w-full">
                    <div className="flex items-center justify-between mb-2">
                        <span className="uppercase text-sm font-semibold">Goal Progress</span>
                        <span className="text-green-600 ">68%</span>
                    </div>
                    <Progress color="green" value={80} className="w-full h-1.5" />
                </CardAction>
            </Card>
        </section>
    )
}

export default Insights