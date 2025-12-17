"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { OpportunityCard } from "@/components/opportunity-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Download,
  FileText,
  Share2,
  ThumbsUp,
  ThumbsDown,
  Mail,
  MessageCircle,
  Linkedin,
  Twitter,
  LinkIcon,
  Check,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function AnalysisDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [showExplanation, setShowExplanation] = useState(false)
  const [shareDialogOpen, setShareDialogOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const analysisData: Record<string, any> = {
    "1": {
      name: "Metformin",
      therapyArea: "Oncology",
      target: "United States",
      date: "January 15, 2025",
      opportunities: [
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
      ],
    },
    "2": {
      name: "Aspirin",
      therapyArea: "Cardiology",
      target: "European Union",
      date: "January 12, 2025",
      opportunities: [
        {
          title: "Colorectal Cancer Prevention",
          description: "Low-dose aspirin for long-term colorectal cancer prevention in high-risk populations.",
          clinicalRationale:
            "Meta-analysis shows 24% reduction in colorectal cancer incidence with daily low-dose aspirin over 5 years.",
          marketPotential: "High" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 88,
        },
        {
          title: "Gastro-Resistant Coating",
          description: "Develop advanced gastro-resistant formulation to minimize GI bleeding risk.",
          clinicalRationale:
            "Novel coating technology reduces gastric erosion by 67% while maintaining bioavailability.",
          marketPotential: "High" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 91,
        },
        {
          title: "Combination with Statins",
          description: "Fixed-dose combination with statins for comprehensive cardiovascular protection.",
          clinicalRationale: "Synergistic effects show 43% reduction in major cardiovascular events vs. monotherapy.",
          marketPotential: "High" as const,
          riskLevel: "Medium" as const,
          feasibilityScore: 84,
        },
      ],
    },
    "3": {
      name: "Atorvastatin",
      therapyArea: "Cardiology",
      target: "Asia-Pacific",
      date: "January 10, 2025",
      opportunities: [
        {
          title: "Combination with Ezetimibe",
          description: "Fixed-dose combination for enhanced LDL-C reduction in high-risk patients.",
          clinicalRationale: "Dual mechanism achieves 65% LDL-C reduction vs. 50% with statin alone.",
          marketPotential: "High" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 93,
        },
        {
          title: "Pediatric Familial Hypercholesterolemia",
          description: "Indication expansion for children aged 6-17 with severe familial hypercholesterolemia.",
          clinicalRationale: "Clinical trials demonstrate safety and 40% LDL-C reduction in pediatric population.",
          marketPotential: "Medium" as const,
          riskLevel: "Medium" as const,
          feasibilityScore: 79,
        },
        {
          title: "Once-Weekly Formulation",
          description: "Novel delivery system for once-weekly dosing to improve adherence.",
          clinicalRationale: "Controlled-release technology maintains therapeutic levels with single weekly dose.",
          marketPotential: "High" as const,
          riskLevel: "Medium" as const,
          feasibilityScore: 81,
        },
      ],
    },
    "4": {
      name: "Losartan",
      therapyArea: "Cardiology",
      target: "United States",
      date: "January 8, 2025",
      opportunities: [
        {
          title: "Marfan Syndrome Treatment",
          description: "Repurpose for aortic root dilation prevention in Marfan syndrome patients.",
          clinicalRationale: "Clinical evidence shows 52% reduction in aortic root growth rate vs. placebo.",
          marketPotential: "Medium" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 86,
        },
        {
          title: "Diabetic Nephropathy",
          description: "Indication expansion for early-stage diabetic kidney disease protection.",
          clinicalRationale: "Reduces proteinuria by 38% and slows eGFR decline in diabetic patients.",
          marketPotential: "High" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 90,
        },
        {
          title: "Fixed-Dose Triple Combination",
          description: "Triple pill with HCTZ and amlodipine for resistant hypertension.",
          clinicalRationale: "Achieves BP control in 78% of resistant hypertension patients vs. 41% with dual therapy.",
          marketPotential: "High" as const,
          riskLevel: "Low" as const,
          feasibilityScore: 89,
        },
      ],
    },
  }

  const currentAnalysis = analysisData[params.id] || analysisData["1"]
  const opportunities = currentAnalysis.opportunities

  const shareUrl = typeof window !== "undefined" ? window.location.href : ""
  const shareTitle = `PharmaScout Analysis: ${currentAnalysis.name}`
  const shareText = `Check out this pharmaceutical innovation analysis for ${currentAnalysis.name} - ${opportunities.length} strategic opportunities identified!`

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl)
    const encodedText = encodeURIComponent(shareText)
    const encodedTitle = encodeURIComponent(shareTitle)

    let url = ""

    switch (platform) {
      case "whatsapp":
        url = `https://wa.me/?text=${encodedText}%20${encodedUrl}`
        break
      case "gmail":
        url = `https://mail.google.com/mail/?view=cm&su=${encodedTitle}&body=${encodedText}%20${encodedUrl}`
        break
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
        break
      case "twitter":
        url = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`
        break
      case "copy":
        navigator.clipboard.writeText(shareUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
        return
    }

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  const downloadPDF = () => {
    const pdfContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>PharmaScout Analysis - ${currentAnalysis.name}</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 40px;
      color: #1a1a1a;
      line-height: 1.6;
    }
    .header {
      border-bottom: 3px solid #0066cc;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo {
      font-size: 24px;
      font-weight: bold;
      color: #0066cc;
      margin-bottom: 10px;
    }
    h1 {
      color: #0066cc;
      font-size: 32px;
      margin: 10px 0;
    }
    .meta {
      color: #666;
      font-size: 14px;
      margin-top: 10px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      background: #e6f2ff;
      color: #0066cc;
      border-radius: 4px;
      font-size: 12px;
      margin-right: 8px;
    }
    .opportunity {
      background: #f8f9fa;
      border-left: 4px solid #0066cc;
      padding: 20px;
      margin-bottom: 20px;
      page-break-inside: avoid;
    }
    .opportunity h3 {
      color: #0066cc;
      margin-top: 0;
      font-size: 20px;
    }
    .opportunity-meta {
      display: flex;
      gap: 20px;
      margin-top: 15px;
      font-size: 14px;
    }
    .opportunity-meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .label {
      font-weight: 600;
      color: #333;
    }
    .value {
      color: #666;
    }
    .high { color: #16a34a; font-weight: 600; }
    .medium { color: #ea580c; font-weight: 600; }
    .low { color: #dc2626; font-weight: 600; }
    .section {
      margin-top: 30px;
      page-break-inside: avoid;
    }
    .section h2 {
      color: #0066cc;
      border-bottom: 2px solid #e6f2ff;
      padding-bottom: 10px;
      font-size: 24px;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #e6e6e6;
      text-align: center;
      color: #666;
      font-size: 12px;
    }
    @media print {
      body { margin: 20px; }
      .opportunity { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">🔬 PharmaScout AI</div>
    <h1>${currentAnalysis.name}</h1>
    <div style="margin-top: 15px;">
      <span class="badge">${currentAnalysis.therapyArea}</span>
      <span class="badge">${opportunities.length} Opportunities Identified</span>
    </div>
    <div class="meta">
      Analysis Date: ${currentAnalysis.date} | Target Market: ${currentAnalysis.target}
    </div>
  </div>

  <div class="section">
    <h2>Executive Summary</h2>
    <p>
      This comprehensive analysis identifies ${opportunities.length} strategic opportunities for ${currentAnalysis.name} 
      in the ${currentAnalysis.target} market. Our AI-powered analysis leveraged clinical trials data, 
      patent landscapes, regulatory pathways, and market intelligence to uncover high-potential opportunities 
      for innovation and market expansion.
    </p>
  </div>

  <div class="section">
    <h2>Identified Opportunities</h2>
    ${opportunities
      .map(
        (opp: any, index: number) => `
      <div class="opportunity">
        <h3>${index + 1}. ${opp.title}</h3>
        <p><strong>Description:</strong> ${opp.description}</p>
        <p><strong>Clinical Rationale:</strong> ${opp.clinicalRationale}</p>
        <div class="opportunity-meta">
          <div class="opportunity-meta-item">
            <span class="label">Market Potential:</span>
            <span class="value ${opp.marketPotential.toLowerCase()}">${opp.marketPotential}</span>
          </div>
          <div class="opportunity-meta-item">
            <span class="label">Risk Level:</span>
            <span class="value ${opp.riskLevel.toLowerCase()}">${opp.riskLevel}</span>
          </div>
          <div class="opportunity-meta-item">
            <span class="label">Feasibility Score:</span>
            <span class="value">${opp.feasibilityScore}/100</span>
          </div>
        </div>
      </div>
    `,
      )
      .join("")}
  </div>

  <div class="section">
    <h2>Data Sources & Methodology</h2>
    <ul>
      <li><strong>Clinical Trials:</strong> ClinicalTrials.gov database analysis</li>
      <li><strong>Patent Intelligence:</strong> USPTO & EPO patent landscape review</li>
      <li><strong>Market Data:</strong> IQVIA market intelligence and forecasting</li>
      <li><strong>Regulatory:</strong> FDA & EMA regulatory pathway assessment</li>
      <li><strong>Scientific Literature:</strong> PubMed research analysis</li>
    </ul>
  </div>

  <div class="section">
    <h2>Recommendations</h2>
    <p>
      Based on our comprehensive analysis, we recommend prioritizing opportunities with high market potential 
      and feasibility scores above 85. Each opportunity has been evaluated across clinical, regulatory, 
      market, and patent dimensions to ensure strategic alignment with your portfolio objectives.
    </p>
  </div>

  <div class="footer">
    <p><strong>PharmaScout AI</strong> | Agentic Intelligence for Pharmaceutical Innovation</p>
    <p>This report was generated using AI-powered analysis. All recommendations should be validated with internal expertise.</p>
    <p>© 2025 PharmaScout. Confidential and Proprietary.</p>
  </div>
</body>
</html>
    `

    const blob = new Blob([pdfContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `PharmaScout_Analysis_${currentAnalysis.name}_${new Date().toISOString().split("T")[0]}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/history">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to History
            </Link>
          </Button>
        </div>

        {/* Analysis Header */}
        <div className="mb-8">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-bold text-foreground">{currentAnalysis.name}</h1>
                <Badge variant="outline">{currentAnalysis.therapyArea}</Badge>
                <Badge variant="outline" className="bg-accent/10 text-accent">
                  {opportunities.length} opportunities
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Analyzed on {currentAnalysis.date} • Target: {currentAnalysis.target}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={downloadPDF}>
                <Download className="mr-2 h-4 w-4" />
                PDF
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="mr-2 h-4 w-4" />
                PPT
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShareDialogOpen(true)}>
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Opportunities */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-foreground">Identified Opportunities</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {opportunities.map((opportunity, index) => (
              <OpportunityCard key={index} {...opportunity} />
            ))}
          </div>
        </div>

        {/* AI Explainability */}
        <Card className="mb-8 bg-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">AI Reasoning & Explainability</CardTitle>
              <Button variant="outline" size="sm" onClick={() => setShowExplanation(!showExplanation)}>
                {showExplanation ? "Hide" : "Show"} Details
              </Button>
            </div>
          </CardHeader>
          {showExplanation && (
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">Why did AI suggest these opportunities?</h4>
                  <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
                    <li>
                      Market analysis revealed $2.1B generic market with strong growth trajectory and unmet patient
                      needs
                    </li>
                    <li>
                      Clinical trials database showed 127 active studies exploring new indications and formulations
                    </li>
                    <li>
                      Patent landscape analysis confirmed primary patents expired with formulation innovation windows
                    </li>
                    <li>Regulatory pathway assessment identified favorable 505(b)(2) options for new formulations</li>
                    <li>Scientific literature review uncovered emerging neuroprotective and metabolic benefits</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-background/50 p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Data Sources:</strong> ClinicalTrials.gov (127 trials), USPTO &
                    EPO (patent data), IQVIA market intelligence, FDA & EMA regulatory databases, PubMed (3,847 recent
                    articles)
                  </p>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Evidence Tabs */}
        <Card className="mb-8 bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Supporting Evidence</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="market" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="market">Market</TabsTrigger>
                <TabsTrigger value="clinical">Clinical</TabsTrigger>
                <TabsTrigger value="patent">Patent</TabsTrigger>
                <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
              </TabsList>

              <TabsContent value="market" className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Key Market Insights</h4>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    <li>Global diabetes market projected to reach $78.2B by 2026 (CAGR 6.2%)</li>
                    <li>Generic Metformin market share: $2.1B annually</li>
                    <li>Strong patient demand for improved formulations</li>
                    <li>Emerging markets show 12% growth in diabetes prevalence</li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="clinical" className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Clinical Evidence</h4>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    <li>127 active clinical trials exploring new indications</li>
                    <li>Phase III data shows efficacy in PCOS management</li>
                    <li>Emerging evidence for neuroprotective effects</li>
                    <li>Safety profile well-established across populations</li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="patent" className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Patent Analysis</h4>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    <li>Primary patents expired; open for generic formulations</li>
                    <li>23 new formulation patents filed in last 2 years</li>
                    <li>No blocking patents for extended-release formulations</li>
                    <li>Freedom to operate for combination products</li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="regulatory" className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">Regulatory Pathway</h4>
                  <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                    <li>505(b)(2) pathway available for new formulations</li>
                    <li>ANDA pathway for standard generic versions</li>
                    <li>FDA guidance available for ER formulations</li>
                    <li>Pediatric exclusivity opportunities exist</li>
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Feedback */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Was this analysis helpful?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ThumbsUp className="mr-2 h-4 w-4" />
                Yes, very helpful
              </Button>
              <Button variant="outline" size="sm">
                <ThumbsDown className="mr-2 h-4 w-4" />
                Needs improvement
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">Share Analysis</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Share this pharmaceutical analysis with your team
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => handleShare("whatsapp")}
            >
              <MessageCircle className="mr-3 h-5 w-5 text-[#25D366]" />
              Share via WhatsApp
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => handleShare("gmail")}
            >
              <Mail className="mr-3 h-5 w-5 text-[#EA4335]" />
              Share via Gmail
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => handleShare("linkedin")}
            >
              <Linkedin className="mr-3 h-5 w-5 text-[#0A66C2]" />
              Share on LinkedIn
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => handleShare("twitter")}
            >
              <Twitter className="mr-3 h-5 w-5 text-[#1DA1F2]" />
              Share on Twitter
            </Button>
            <div className="border-t border-border pt-3">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => handleShare("copy")}
              >
                {copied ? (
                  <>
                    <Check className="mr-3 h-5 w-5 text-accent" />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <LinkIcon className="mr-3 h-5 w-5" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
