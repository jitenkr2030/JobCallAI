'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { 
  FileText, 
  Download, 
  Share2, 
  Mail, 
  User, 
  Clock, 
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Star
} from "lucide-react"

interface ReportData {
  id: string
  candidate: {
    name: string
    email: string
    role: string
  }
  interview: {
    role: string
    duration: string
    completedAt: string
    template: {
      title: string
      difficulty: string
    }
  }
  overallScore: number
  technicalScore: number
  softSkills: {
    confidence: number
    clarity: number
    emotion_control: number
  }
  strengths: string[]
  weaknesses: string[]
  summary: string
  recommendations: string
  nextSteps: string
  transcript?: string
}

export default function ReportPage() {
  const [report, setReport] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading report data
    setTimeout(() => {
      setReport({
        id: '1',
        candidate: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          role: 'Software Engineer'
        },
        interview: {
          role: 'Software Engineer',
          duration: '8m 25s',
          completedAt: '2024-01-20T10:08:25Z',
          template: {
            title: 'Software Engineer Interview',
            difficulty: 'MEDIUM'
          }
        },
        overallScore: 82,
        technicalScore: 76,
        softSkills: {
          confidence: 88,
          clarity: 85,
          emotion_control: 79
        },
        strengths: [
          'Clear articulation of technical concepts',
          'Good problem-solving approach',
          'Strong communication skills',
          'Relevant project experience'
        ],
        weaknesses: [
          'Could provide more specific examples',
          'Limited experience with system design',
          'Needs deeper domain knowledge'
        ],
        summary: 'John demonstrated strong technical fundamentals and excellent communication skills during the interview. He answered questions with confidence and provided relevant examples from his experience. While he shows good potential, he would benefit from more exposure to complex system design scenarios and deeper domain knowledge in specific areas.',
        recommendations: 'Consider for technical round 2 with focus on system design and domain-specific knowledge. Recommend pairing with a senior team member for mentorship opportunities.',
        nextSteps: 'Proceed to technical round 2. Assign a coding challenge focused on system design. Schedule follow-up interview with engineering lead.',
        transcript: 'Interviewer: Tell me about your experience with Python...\nCandidate: I have extensive experience with Python, having worked on several projects including a web scraping tool for e-commerce price monitoring and a data analysis pipeline for financial forecasting...'
      })
      setLoading(false)
    }, 1000)
  }, [])

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent'
    if (score >= 80) return 'Good'
    if (score >= 70) return 'Average'
    return 'Below Average'
  }

  const exportReport = (format: 'pdf' | 'excel') => {
    console.log(`Exporting report as ${format}`)
    // In a real implementation, this would generate and download the file
  }

  const shareReport = () => {
    console.log('Sharing report')
    // In a real implementation, this would open a share dialog
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">Loading report...</p>
        </div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-300">Report not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <FileText className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Interview Report
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {report.candidate.name} - {report.interview.role}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => exportReport('pdf')}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={() => exportReport('excel')}>
                <Download className="w-4 h-4 mr-2" />
                Excel
              </Button>
              <Button variant="outline" size="sm" onClick={shareReport}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button size="sm">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(report.overallScore)}`}>
                {report.overallScore}
              </div>
              <p className="text-xs text-muted-foreground">
                {getScoreLabel(report.overallScore)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Technical Score</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(report.technicalScore)}`}>
                {report.technicalScore}
              </div>
              <p className="text-xs text-muted-foreground">
                {getScoreLabel(report.technicalScore)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Soft Skills</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {Math.round((report.softSkills.confidence + report.softSkills.clarity + report.softSkills.emotion_control) / 3)}
              </div>
              <p className="text-xs text-muted-foreground">
                Average soft skills
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{report.interview.duration}</div>
              <p className="text-xs text-muted-foreground">
                Interview length
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Report */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="scores">Detailed Scores</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="transcript">Transcript</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Interview Summary</CardTitle>
                <CardDescription>
                  Comprehensive assessment of candidate performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Candidate Information</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{report.candidate.name}</span>
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          {report.candidate.email}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          {report.candidate.role}
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Interview Details</h4>
                      <div className="space-y-1 text-sm">
                        <div className="text-slate-600 dark:text-slate-300">
                          Role: {report.interview.role}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          Template: {report.interview.template.title}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          Difficulty: {report.interview.template.difficulty}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          Completed: {new Date(report.interview.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h4 className="font-semibold mb-2">Summary</h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {report.summary}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Scores Tab */}
          <TabsContent value="scores" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Skills</CardTitle>
                  <CardDescription>
                    Assessment of technical knowledge and problem-solving abilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Overall Technical Score</span>
                        <span className={`text-sm font-bold ${getScoreColor(report.technicalScore)}`}>
                          {report.technicalScore}/100
                        </span>
                      </div>
                      <Progress value={report.technicalScore} className="h-2" />
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      {getScoreLabel(report.technicalScore)} technical performance
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Soft Skills</CardTitle>
                  <CardDescription>
                    Evaluation of communication, confidence, and emotional intelligence
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Confidence</span>
                        <span className={`text-sm font-bold ${getScoreColor(report.softSkills.confidence)}`}>
                          {report.softSkills.confidence}/100
                        </span>
                      </div>
                      <Progress value={report.softSkills.confidence} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Clarity</span>
                        <span className={`text-sm font-bold ${getScoreColor(report.softSkills.clarity)}`}>
                          {report.softSkills.clarity}/100
                        </span>
                      </div>
                      <Progress value={report.softSkills.clarity} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Emotional Control</span>
                        <span className={`text-sm font-bold ${getScoreColor(report.softSkills.emotion_control)}`}>
                          {report.softSkills.emotion_control}/100
                        </span>
                      </div>
                      <Progress value={report.softSkills.emotion_control} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {report.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    Areas for Improvement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {report.weaknesses.map((weakness, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm">{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {report.recommendations}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {report.nextSteps}
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transcript Tab */}
          <TabsContent value="transcript" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Interview Transcript</CardTitle>
                <CardDescription>
                  Full transcript of the interview conversation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300 font-mono">
                    {report.transcript}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}