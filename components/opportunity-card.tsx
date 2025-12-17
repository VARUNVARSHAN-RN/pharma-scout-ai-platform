"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

interface OpportunityCardProps {
  title: string
  description: string
  clinicalRationale: string
  marketPotential: "High" | "Medium" | "Low"
  riskLevel: "High" | "Medium" | "Low"
  feasibilityScore: number
  onViewDetails?: () => void
}

export function OpportunityCard({
  title,
  description,
  clinicalRationale,
  marketPotential,
  riskLevel,
  feasibilityScore,
  onViewDetails,
}: OpportunityCardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "text-accent"
      case "Medium":
        return "text-chart-3"
      case "High":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getMarketColor = (market: string) => {
    switch (market) {
      case "High":
        return "bg-accent/10 text-accent border-accent/20"
      case "Medium":
        return "bg-chart-3/10 text-chart-3 border-chart-3/20"
      case "Low":
        return "bg-muted text-muted-foreground border-border"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <Card className="bg-card transition-all hover:border-primary/50">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg text-foreground">{title}</CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-primary/10">
              <span className="text-xl font-bold text-primary">{feasibilityScore}</span>
              <span className="text-[10px] text-muted-foreground">Score</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>

        <div className="space-y-2 rounded-lg bg-background/50 p-4">
          <p className="text-xs font-medium text-muted-foreground">Clinical Rationale</p>
          <p className="text-sm leading-relaxed text-foreground">{clinicalRationale}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className={getMarketColor(marketPotential)}>
            <TrendingUp className="mr-1 h-3 w-3" />
            {marketPotential} Market Potential
          </Badge>
          <Badge variant="outline" className={`${getRiskColor(riskLevel)} border-current`}>
            {riskLevel === "Low" ? <CheckCircle className="mr-1 h-3 w-3" /> : <AlertCircle className="mr-1 h-3 w-3" />}
            {riskLevel} Risk
          </Badge>
        </div>

        {onViewDetails && (
          <Button variant="outline" className="w-full bg-transparent" onClick={onViewDetails}>
            View Detailed Justification
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
