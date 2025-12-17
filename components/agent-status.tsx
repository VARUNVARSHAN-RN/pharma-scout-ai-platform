"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Loader2, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

export type AgentStatus = "pending" | "running" | "completed" | "error"

interface Agent {
  name: string
  status: AgentStatus
  message?: string
}

interface AgentStatusProps {
  agents: Agent[]
}

export function AgentStatus({ agents }: AgentStatusProps) {
  const getStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case "running":
        return <Loader2 className="h-4 w-4 animate-spin text-primary" />
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-accent" />
      case "error":
        return <Circle className="h-4 w-4 text-destructive" />
      default:
        return <Circle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: AgentStatus) => {
    const variants = {
      pending: "secondary",
      running: "default",
      completed: "outline",
      error: "destructive",
    } as const

    return (
      <Badge variant={variants[status]} className="text-xs">
        {status}
      </Badge>
    )
  }

  return (
    <Card className="bg-card">
      <CardContent className="p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Agent Orchestration</h3>
        <div className="space-y-4">
          {agents.map((agent, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-3 rounded-lg border border-border bg-background/50 p-4 transition-all",
                agent.status === "running" && "border-primary/50 bg-primary/5",
              )}
            >
              <div className="mt-0.5">{getStatusIcon(agent.status)}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground">{agent.name}</p>
                  {getStatusBadge(agent.status)}
                </div>
                {agent.message && <p className="text-sm text-muted-foreground">{agent.message}</p>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
