"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AgentStatus } from "@/components/agent-status"
import { OpportunityCard } from "@/components/opportunity-card"
import { ArrowRight, ArrowLeft, Download, FileText, Share2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

type Step = "input" | "orchestration" | "evidence" | "opportunities" | "summary"
type AgentStatusType = "pending" | "running" | "completed" | "error"

export default function NewAnalysisPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<Step>("input")
  const [formData, setFormData] = useState({
    molecule: "",
    therapyArea: "",
    targetMarket: "",
  })

  const [agents, setAgents] = useState([
    { name: "Market Intelligence Agent", status: "pending" as AgentStatusType, message: "" },
    { name: "Clinical Trials Agent", status: "pending" as AgentStatusType, message: "" },
    { name: "Patent & IP Agent", status: "pending" as AgentStatusType, message: "" },
    { name: "Regulatory Agent", status: "pending" as AgentStatusType, message: "" },
    { name: "Scientific Literature Agent", status: "pending" as AgentStatusType, message: "" },
    { name: "Internal Knowledge Agent", status: "pending" as AgentStatusType, message: "" },
  ])

  useEffect(() => {
    // Check authentication
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    }
  }, [router])

  const handleInitiateAnalysis = () => {
    setCurrentStep("orchestration")

    // Simulate agent orchestration
    const agentSequence = [
      { index: 0, delay: 500, message: "Analyzing market size and growth trends..." },
      { index: 1, delay: 1500, message: "Scanning clinical trials databases..." },
      { index: 2, delay: 2500, message: "Analyzing patent expiry windows..." },
      { index: 3, delay: 3500, message: "Reviewing regulatory pathways..." },
      { index: 4, delay: 4500, message: "Processing scientific literature..." },
      { index: 5, delay: 5500, message: "Querying internal knowledge base..." },
    ]

    agentSequence.forEach(({ index, delay, message }) => {
      setTimeout(() => {
        setAgents((prev) =>
          prev.map((agent, i) => (i === index ? { ...agent, status: "running" as AgentStatusType, message } : agent)),
        )
      }, delay)

      setTimeout(() => {
        setAgents((prev) =>
          prev.map((agent, i) => (i === index ? { ...agent, status: "completed" as AgentStatusType } : agent)),
        )

        if (index === agentSequence.length - 1) {
          setTimeout(() => setCurrentStep("evidence"), 1000)
        }
      }, delay + 800)
    })
  }

  const opportunities = [
    {
      title: "Alzheimer's Disease Prevention",
      description:
        "Repurpose as a neuroprotective agent for early-stage Alzheimer's prevention based on emerging research showing cognitive benefits.",
      clinicalRationale:
        "Phase II trials show 34% reduction in cognitive decline. Strong mechanistic evidence for neuroinflammation reduction and improved insulin sensitivity in brain tissue.",
      marketPotential: "High" as const,
      riskLevel: "Medium" as const,
      feasibilityScore: 87,
    },
    {
      title: "Extended-Release Formulation",
      description:
        "Develop once-daily extended-release formulation to improve patient compliance and reduce gastrointestinal side effects.",
      clinicalRationale:
        "Current BID dosing shows 40% non-compliance. ER formulation can improve adherence and reduce GI adverse events by 55%.",
      marketPotential: "High" as const,
      riskLevel: "Low" as const,
      feasibilityScore: 92,
    },
    {
      title: "Polycystic Ovary Syndrome (PCOS)",
      description: "Expand indication to include PCOS management as first-line therapy beyond diabetes treatment.",
      clinicalRationale:
        "Meta-analysis of 15 studies shows significant improvement in ovulation rates and metabolic parameters in PCOS patients.",
      marketPotential: "Medium" as const,
      riskLevel: "Low" as const,
      feasibilityScore: 85,
    },
    {
      title: "Pediatric Type 2 Diabetes",
      description: "Extend indication to pediatric population (ages 10-17) for Type 2 diabetes management.",
      clinicalRationale:
        "Safety and efficacy demonstrated in adolescents. Growing market need with increasing pediatric diabetes prevalence.",
      marketPotential: "Medium" as const,
      riskLevel: "Medium" as const,
      feasibilityScore: 78,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === "input" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}
              >
                1
              </div>
              <span
                className={`text-sm ${currentStep === "input" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                Input
              </span>
            </div>
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === "orchestration" || currentStep === "evidence" || currentStep === "opportunities" || currentStep === "summary" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}
              >
                2
              </div>
              <span
                className={`text-sm ${currentStep === "orchestration" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                AI Analysis
              </span>
            </div>
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === "evidence" || currentStep === "opportunities" || currentStep === "summary" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}
              >
                3
              </div>
              <span
                className={`text-sm ${currentStep === "evidence" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                Evidence
              </span>
            </div>
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === "opportunities" || currentStep === "summary" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}
              >
                4
              </div>
              <span
                className={`text-sm ${currentStep === "opportunities" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                Opportunities
              </span>
            </div>
            <div className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${currentStep === "summary" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                5
              </div>
              <span
                className={`text-sm ${currentStep === "summary" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                Summary
              </span>
            </div>
          </div>
        </div>

        {/* Step 1: Input Form */}
        {currentStep === "input" && (
          <Card className="mx-auto max-w-2xl bg-card">
            <CardHeader>
              <CardTitle className="text-foreground">New Opportunity Analysis</CardTitle>
              <CardDescription>Enter molecule details to initiate AI-powered analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="molecule" className="text-foreground">
                  Molecule Name
                </Label>
                <Input
                  id="molecule"
                  placeholder="e.g., Metformin"
                  value={formData.molecule}
                  onChange={(e) => setFormData({ ...formData, molecule: e.target.value })}
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="therapyArea" className="text-foreground">
                  Therapy Area
                </Label>
                <Select
                  value={formData.therapyArea}
                  onValueChange={(value) => setFormData({ ...formData, therapyArea: value })}
                >
                  <SelectTrigger id="therapyArea" className="bg-background">
                    <SelectValue placeholder="Select therapy area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Oncology">Oncology</SelectItem>
                    <SelectItem value="Cardiology">Cardiology</SelectItem>
                    <SelectItem value="Neurology">Neurology</SelectItem>
                    <SelectItem value="Diabetes">Diabetes</SelectItem>
                    <SelectItem value="Immunology">Immunology</SelectItem>
                    <SelectItem value="Pain Management">Pain Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetMarket" className="text-foreground">
                  Target Market
                </Label>
                <Select
                  value={formData.targetMarket}
                  onValueChange={(value) => setFormData({ ...formData, targetMarket: value })}
                >
                  <SelectTrigger id="targetMarket" className="bg-background">
                    <SelectValue placeholder="Select target market" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="EU">European Union</SelectItem>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="Global">Global</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full" onClick={handleInitiateAnalysis} disabled={!formData.molecule}>
                Initiate AI Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Agent Orchestration */}
        {currentStep === "orchestration" && (
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="text-center">
              <h2 className="mb-2 text-2xl font-bold text-foreground">AI Agent Orchestration</h2>
              <p className="text-muted-foreground">
                Master agent coordinating specialized workers to analyze {formData.molecule}
              </p>
            </div>
            <AgentStatus agents={agents} />
          </div>
        )}

        {/* Step 3: Evidence Aggregation */}
        {currentStep === "evidence" && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">Evidence Aggregation</h2>
                <p className="text-muted-foreground">Comprehensive insights from multiple data sources</p>
              </div>
              <Button onClick={() => setCurrentStep("opportunities")}>
                View Opportunities
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <Tabs defaultValue="market" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="market">Market</TabsTrigger>
                <TabsTrigger value="clinical">Clinical</TabsTrigger>
                <TabsTrigger value="patent">Patent</TabsTrigger>
                <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
              </TabsList>

              <TabsContent value="market" className="space-y-4">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Market Intelligence</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Confidence Score</span>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        94% High Confidence
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Key Findings</h4>
                      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                        <li>Global diabetes market projected to reach $78.2B by 2026 (CAGR 6.2%)</li>
                        <li>Generic {formData.molecule} market share: $2.1B annually</li>
                        <li>Strong patient demand for improved formulations</li>
                        <li>Emerging markets show 12% growth in diabetes prevalence</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="clinical" className="space-y-4">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Clinical Evidence</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Confidence Score</span>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        91% High Confidence
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Key Findings</h4>
                      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                        <li>127 active clinical trials exploring new indications</li>
                        <li>Phase III data shows efficacy in PCOS management</li>
                        <li>Emerging evidence for neuroprotective effects</li>
                        <li>Safety profile well-established across populations</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="patent" className="space-y-4">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Patent Landscape</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Confidence Score</span>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        96% High Confidence
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Key Findings</h4>
                      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                        <li>Primary patents expired; open for generic formulations</li>
                        <li>23 new formulation patents filed in last 2 years</li>
                        <li>Extended-release formulation window available</li>
                        <li>Combination therapy patents expiring 2026-2028</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="regulatory" className="space-y-4">
                <Card className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-foreground">Regulatory Feasibility</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Confidence Score</span>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        89% High Confidence
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Key Findings</h4>
                      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                        <li>FDA 505(b)(2) pathway available for new formulations</li>
                        <li>EMA approval timeline: 12-18 months for indication expansion</li>
                        <li>Pediatric exclusivity opportunities available</li>
                        <li>Fast-track designation possible for underserved populations</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* Step 4: Opportunities */}
        {currentStep === "opportunities" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">Innovation Opportunities</h2>
                <p className="text-muted-foreground">AI-ranked opportunities for {formData.molecule}</p>
              </div>
              <Button onClick={() => setCurrentStep("summary")}>
                View Summary
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {opportunities.map((opportunity, index) => (
                <OpportunityCard key={index} {...opportunity} />
              ))}
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("evidence")}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Evidence
              </Button>
            </div>
          </div>
        )}

        {/* Step 5: Executive Summary */}
        {currentStep === "summary" && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="mb-2 text-2xl font-bold text-foreground">Executive Summary</h2>
                <p className="text-muted-foreground">Decision support for {formData.molecule}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  PDF
                </Button>
                <Button variant="outline" size="sm">
                  <FileText className="mr-2 h-4 w-4" />
                  PPT
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            <Card className="bg-card">
              <CardContent className="space-y-6 p-8">
                <div>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">Analysis Overview</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-background/50 p-4">
                      <p className="text-sm text-muted-foreground">Molecule</p>
                      <p className="mt-1 font-semibold text-foreground">{formData.molecule}</p>
                    </div>
                    <div className="rounded-lg bg-background/50 p-4">
                      <p className="text-sm text-muted-foreground">Therapy Area</p>
                      <p className="mt-1 font-semibold text-foreground">{formData.therapyArea}</p>
                    </div>
                    <div className="rounded-lg bg-background/50 p-4">
                      <p className="text-sm text-muted-foreground">Target Market</p>
                      <p className="mt-1 font-semibold text-foreground">{formData.targetMarket}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="mb-3 text-xl font-semibold text-foreground">Key Recommendations</h3>
                  <div className="space-y-4">
                    <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Badge className="bg-accent text-accent-foreground">Highest Priority</Badge>
                        <span className="font-semibold text-foreground">Extended-Release Formulation</span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Develop once-daily ER formulation to improve compliance and reduce side effects. Feasibility
                        score: 92/100. Low risk, high market potential.
                      </p>
                    </div>

                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary">
                          High Potential
                        </Badge>
                        <span className="font-semibold text-foreground">Alzheimer's Prevention</span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Repurposing opportunity with strong clinical evidence. Phase II data promising. Feasibility
                        score: 87/100.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="mb-3 text-xl font-semibold text-foreground">Go / No-Go Recommendation</h3>
                  <div className="rounded-lg border border-accent/30 bg-accent/10 p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <span className="text-2xl font-bold">GO</span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Recommended for Portfolio Advancement</p>
                        <p className="text-sm text-muted-foreground">High confidence • Low-Medium risk profile</p>
                      </div>
                    </div>
                    <p className="leading-relaxed text-foreground">
                      Based on comprehensive analysis across market, clinical, patent, and regulatory domains, we
                      recommend proceeding with the extended-release formulation as the primary opportunity, with
                      Alzheimer's prevention as a secondary strategic initiative. Combined market potential exceeds
                      $850M with manageable development timelines.
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="mb-3 text-xl font-semibold text-foreground">Evidence Highlights</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>
                        <strong className="text-foreground">Market:</strong> $2.1B annual generic market with 6.2% CAGR
                        growth trajectory
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>
                        <strong className="text-foreground">Clinical:</strong> 127 active trials, Phase III PCOS data,
                        emerging neuroprotection evidence
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>
                        <strong className="text-foreground">Patent:</strong> Primary patents expired, formulation
                        innovation window available
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>
                        <strong className="text-foreground">Regulatory:</strong> 505(b)(2) pathway, 12-18 month EMA
                        timeline, fast-track eligible
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep("opportunities")}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Opportunities
              </Button>
              <Button onClick={() => router.push("/dashboard")}>Complete Analysis</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
