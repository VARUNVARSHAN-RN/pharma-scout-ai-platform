import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Zap, Shield, Brain, TrendingUp, Users, Clock } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            AI-Powered Decision Intelligence
          </div>
          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            From Months to Minutes: AI-Powered Pharma Innovation Discovery
          </h1>
          <p className="mb-8 text-pretty text-xl leading-relaxed text-muted-foreground">
            Reduce innovation research time from 2–3 months to minutes with agentic AI that orchestrates market,
            clinical, patent, and regulatory intelligence.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="group">
              <Link href="/dashboard">
                Start Opportunity Discovery
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#demo">View Demo Workflow</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-card transition-all hover:border-primary/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Faster Opportunity Discovery</h3>
              <p className="leading-relaxed text-muted-foreground">
                Identify value-added innovation opportunities like drug repurposing and indication expansion in minutes
                instead of months.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card transition-all hover:border-primary/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Evidence-Backed Decisions</h3>
              <p className="leading-relaxed text-muted-foreground">
                Every recommendation is supported by comprehensive clinical, market, patent, and regulatory evidence
                with full traceability.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card transition-all hover:border-primary/50">
            <CardContent className="p-6">
              <div className="mb-4 inline-flex rounded-lg bg-chart-3/10 p-3">
                <Brain className="h-6 w-6 text-chart-3" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Agentic AI Orchestration</h3>
              <p className="leading-relaxed text-muted-foreground">
                Master AI agent coordinates multiple specialized worker agents analyzing different data sources in
                parallel for comprehensive insights.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <p className="text-5xl font-bold text-foreground">98%</p>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Faster Research Time</p>
            </div>
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                <p className="text-5xl font-bold text-foreground">500+</p>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Opportunities Identified</p>
            </div>
            <div className="text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Users className="h-5 w-5 text-chart-3" />
                <p className="text-5xl font-bold text-foreground">50+</p>
              </div>
              <p className="text-sm font-medium text-muted-foreground">Strategy Teams Empowered</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Transform Your Innovation Strategy?
          </h2>
          <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">
            Join leading pharmaceutical companies using AI to accelerate their innovation discovery process.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            © 2025 PharmaScout AI. Enterprise-grade pharmaceutical innovation intelligence.
          </p>
        </div>
      </footer>
    </div>
  )
}
