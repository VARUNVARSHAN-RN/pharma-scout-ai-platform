"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Download, Eye } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function HistoryPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterTherapy, setFilterTherapy] = useState("all")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    }
  }, [router])

  const analyses = [
    {
      id: 1,
      molecule: "Metformin",
      therapyArea: "Oncology",
      date: "2025-01-15",
      opportunities: 4,
      topOpportunity: "Alzheimer's Prevention",
      feasibilityScore: 87,
      status: "completed",
    },
    {
      id: 2,
      molecule: "Aspirin",
      therapyArea: "Cardiology",
      date: "2025-01-12",
      opportunities: 3,
      topOpportunity: "Colorectal Cancer Prevention",
      feasibilityScore: 82,
      status: "completed",
    },
    {
      id: 3,
      molecule: "Ibuprofen",
      therapyArea: "Pain Management",
      date: "2025-01-10",
      opportunities: 5,
      topOpportunity: "Transdermal Patch",
      feasibilityScore: 91,
      status: "completed",
    },
    {
      id: 4,
      molecule: "Atorvastatin",
      therapyArea: "Cardiology",
      date: "2025-01-08",
      opportunities: 3,
      topOpportunity: "Dementia Prevention",
      feasibilityScore: 78,
      status: "completed",
    },
    {
      id: 5,
      molecule: "Sildenafil",
      therapyArea: "Cardiology",
      date: "2025-01-05",
      opportunities: 4,
      topOpportunity: "Pulmonary Hypertension",
      feasibilityScore: 89,
      status: "completed",
    },
    {
      id: 6,
      molecule: "Losartan",
      therapyArea: "Cardiology",
      date: "2025-01-03",
      opportunities: 2,
      topOpportunity: "Marfan Syndrome",
      feasibilityScore: 75,
      status: "completed",
    },
  ]

  const filteredAnalyses = analyses.filter((analysis) => {
    const matchesSearch =
      analysis.molecule.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.topOpportunity.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterTherapy === "all" || analysis.therapyArea === filterTherapy

    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Analysis History</h1>
          <p className="text-muted-foreground">View and compare past opportunity analyses</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by molecule or opportunity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-card pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={filterTherapy} onValueChange={setFilterTherapy}>
              <SelectTrigger className="w-[200px] bg-card">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by therapy" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Therapy Areas</SelectItem>
                <SelectItem value="Oncology">Oncology</SelectItem>
                <SelectItem value="Cardiology">Cardiology</SelectItem>
                <SelectItem value="Neurology">Neurology</SelectItem>
                <SelectItem value="Diabetes">Diabetes</SelectItem>
                <SelectItem value="Pain Management">Pain Management</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {filteredAnalyses.map((analysis) => (
            <Card key={analysis.id} className="bg-card transition-all hover:border-primary/50">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold text-foreground">{analysis.molecule}</h3>
                      <Badge variant="outline">{analysis.therapyArea}</Badge>
                      <Badge variant="outline" className="bg-accent/10 text-accent">
                        {analysis.opportunities} opportunities
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Top Opportunity</p>
                      <p className="font-medium text-foreground">{analysis.topOpportunity}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span>Analyzed: {analysis.date}</span>
                      <span>•</span>
                      <span>Feasibility Score: {analysis.feasibilityScore}/100</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/analysis/${analysis.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAnalyses.length === 0 && (
          <Card className="bg-card">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No analyses found matching your criteria</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
