"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, Clock, Users, Plus, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  if (!user) return null

  const recentAnalyses = [
    {
      id: 1,
      molecule: "Metformin",
      therapyArea: "Oncology",
      date: "2025-01-15",
      opportunities: 4,
      status: "completed",
    },
    {
      id: 2,
      molecule: "Aspirin",
      therapyArea: "Cardiology",
      date: "2025-01-12",
      opportunities: 3,
      status: "completed",
    },
    {
      id: 3,
      molecule: "Ibuprofen",
      therapyArea: "Pain Management",
      date: "2025-01-10",
      opportunities: 5,
      status: "completed",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {user.name || user.email.split("@")[0]}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {user.role || "Strategy Manager"} • Innovation Discovery Dashboard
            </p>
          </div>
          <Button size="lg" asChild className="group">
            <Link href="/analysis/new">
              <Plus className="mr-2 h-5 w-5" />
              New Analysis
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Molecules Analyzed"
            value={47}
            icon={BarChart3}
            trend={{ value: "+12 this month", positive: true }}
          />
          <StatCard title="Opportunities Identified" value={186} icon={TrendingUp} description="Across all analyses" />
          <StatCard title="Avg Research Time" value="8 min" icon={Clock} description="vs 2-3 months traditional" />
          <StatCard title="Active Projects" value={12} icon={Users} description="Team collaboration" />
        </div>

        {/* Recent Analyses */}
        <Card className="bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Recent Analyses</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/history">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnalyses.map((analysis) => (
                <div
                  key={analysis.id}
                  className="flex flex-col gap-4 rounded-lg border border-border bg-background/50 p-4 transition-all hover:border-primary/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">{analysis.molecule}</h3>
                      <Badge variant="outline" className="text-xs">
                        {analysis.therapyArea}
                      </Badge>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        {analysis.opportunities} opportunities
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Analyzed on {analysis.date}</p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/analysis/${analysis.id}`}>View Results</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="bg-card transition-all hover:border-primary/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Market Intelligence</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Access comprehensive market analysis and competitive landscape insights for your molecules.
              </p>
              <Button variant="outline" size="sm">
                Explore Market Data
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card transition-all hover:border-primary/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Team Collaboration</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                Share analyses and insights with your strategy team for collaborative decision-making.
              </p>
              <Button variant="outline" size="sm">
                Manage Team
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
