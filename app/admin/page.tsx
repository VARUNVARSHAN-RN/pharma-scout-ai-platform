"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, Activity, Database, Settings, Plus, Trash2, Edit } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== "Admin") {
        router.push("/dashboard")
      }
      setUser(parsedUser)
    }
  }, [router])

  if (!user) return null

  const users = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.j@pharma.com",
      role: "Strategy Manager",
      analyses: 23,
      status: "active",
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael.c@pharma.com",
      role: "R&D Analyst",
      analyses: 18,
      status: "active",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.r@pharma.com",
      role: "Portfolio Lead",
      analyses: 31,
      status: "active",
    },
    {
      id: 4,
      name: "David Park",
      email: "david.p@pharma.com",
      role: "Strategy Manager",
      analyses: 15,
      status: "inactive",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground">Manage users, monitor system usage, and configure data sources</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Users" value={24} icon={Users} description="4 active sessions" />
          <StatCard title="Agent Usage" value="847" icon={Activity} description="This month" />
          <StatCard title="Data Sources" value={6} icon={Database} description="All connected" />
          <StatCard title="System Health" value="98%" icon={Settings} description="All systems operational" />
        </div>

        {/* User Management */}
        <Card className="mb-8 bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">User Management</CardTitle>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-4 rounded-lg border border-border bg-background/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">{user.name}</h3>
                      <Badge variant={user.status === "active" ? "default" : "secondary"}>{user.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{user.role}</span>
                      <span>•</span>
                      <span>{user.analyses} analyses completed</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Source Configuration */}
        <Card className="mb-8 bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Data Source Access</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="clinical-trials" className="text-foreground">
                  Clinical Trials Database
                </Label>
                <Input id="clinical-trials" value="ClinicalTrials.gov API" readOnly className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patent-db" className="text-foreground">
                  Patent Database
                </Label>
                <Input id="patent-db" value="USPTO & EPO APIs" readOnly className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="market-data" className="text-foreground">
                  Market Intelligence
                </Label>
                <Input id="market-data" value="IQVIA & Internal Data" readOnly className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="regulatory" className="text-foreground">
                  Regulatory Database
                </Label>
                <Input id="regulatory" value="FDA & EMA Portals" readOnly className="bg-background" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Monitoring */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Agent Usage Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg bg-background/50 p-4">
                <div>
                  <p className="font-medium text-foreground">Market Intelligence Agent</p>
                  <p className="text-sm text-muted-foreground">142 executions this month</p>
                </div>
                <Badge variant="outline" className="bg-accent/10 text-accent">
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background/50 p-4">
                <div>
                  <p className="font-medium text-foreground">Clinical Trials Agent</p>
                  <p className="text-sm text-muted-foreground">138 executions this month</p>
                </div>
                <Badge variant="outline" className="bg-accent/10 text-accent">
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-background/50 p-4">
                <div>
                  <p className="font-medium text-foreground">Patent & IP Agent</p>
                  <p className="text-sm text-muted-foreground">127 executions this month</p>
                </div>
                <Badge variant="outline" className="bg-accent/10 text-accent">
                  Active
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
