'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Activity,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  MessageSquare,
  BarChart3,
  Settings
} from "lucide-react"

interface LiveCall {
  id: string
  candidate: string
  role: string
  status: 'connecting' | 'active' | 'analyzing' | 'completed'
  duration: string
  score?: number
  emotion: 'neutral' | 'positive' | 'negative' | 'confident' | 'nervous'
  transcript: string[]
  currentQuestion: string
}

interface CallMetrics {
  totalCalls: number
  activeCalls: number
  completedCalls: number
  averageScore: number
  averageDuration: string
}

export default function MonitoringDashboard() {
  const [liveCalls, setLiveCalls] = useState<LiveCall[]>([])
  const [metrics, setMetrics] = useState<CallMetrics>({
    totalCalls: 0,
    activeCalls: 0,
    completedCalls: 0,
    averageScore: 0,
    averageDuration: '0:00'
  })
  const [selectedCall, setSelectedCall] = useState<string | null>(null)
  const [isMonitoring, setIsMonitoring] = useState(true)

  // Simulate real-time call data
  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      // Simulate new call data
      const mockCalls: LiveCall[] = [
        {
          id: '1',
          candidate: 'John Doe',
          role: 'Software Engineer',
          status: 'active',
          duration: '5:23',
          score: 78,
          emotion: 'confident',
          transcript: [
            'Interviewer: Tell me about your experience with Python...',
            'Candidate: I have extensive experience with Python, having worked on several projects...'
          ],
          currentQuestion: 'How do you handle tight deadlines?'
        },
        {
          id: '2',
          candidate: 'Jane Smith',
          role: 'Product Manager',
          status: 'analyzing',
          duration: '8:45',
          score: 85,
          emotion: 'positive',
          transcript: [
            'Interviewer: Describe a situation where you had to work with a difficult team member...',
            'Candidate: In my previous role, I worked with a team member who had a different working style...'
          ],
          currentQuestion: 'What are your career goals?'
        },
        {
          id: '3',
          candidate: 'Bob Johnson',
          role: 'Sales Representative',
          status: 'connecting',
          duration: '0:15',
          emotion: 'neutral',
          transcript: [],
          currentQuestion: 'Welcome to JobCall AI Interview'
        }
      ]

      setLiveCalls(mockCalls)
      
      // Update metrics
      setMetrics({
        totalCalls: 156,
        activeCalls: mockCalls.filter(call => call.status === 'active').length,
        completedCalls: 142,
        averageScore: 78.5,
        averageDuration: '7:32'
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isMonitoring])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'analyzing': return 'bg-blue-100 text-blue-800'
      case 'connecting': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'confident': return 'bg-green-100 text-green-800'
      case 'positive': return 'bg-blue-100 text-blue-800'
      case 'nervous': return 'bg-yellow-100 text-yellow-800'
      case 'negative': return 'bg-red-100 text-red-800'
      case 'neutral': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const selectedCallData = liveCalls.find(call => call.id === selectedCall)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Activity className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Real-time Monitoring
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Live interview monitoring with Microsoft Call Center AI integration
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant={isMonitoring ? "default" : "outline"}
                onClick={() => setIsMonitoring(!isMonitoring)}
              >
                {isMonitoring ? <Activity className="w-4 h-4 mr-2" /> : <Activity className="w-4 h-4 mr-2" />}
                {isMonitoring ? 'Monitoring' : 'Start Monitoring'}
              </Button>
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalCalls}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
              <Phone className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{metrics.activeCalls}</div>
              <p className="text-xs text-muted-foreground">Live now</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{metrics.completedCalls}</div>
              <p className="text-xs text-muted-foreground">Finished</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getScoreColor(metrics.averageScore)}`}>
                {metrics.averageScore}
              </div>
              <p className="text-xs text-muted-foreground">Overall</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.averageDuration}</div>
              <p className="text-xs text-muted-foreground">Per call</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Monitoring Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live Calls List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Live Calls</CardTitle>
                <CardDescription>
                  Currently active interview sessions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {liveCalls.map((call) => (
                    <div
                      key={call.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedCall === call.id
                          ? 'border-primary bg-primary/5'
                          : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedCall(call.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            call.status === 'active' ? 'bg-green-500' :
                            call.status === 'analyzing' ? 'bg-blue-500' :
                            call.status === 'connecting' ? 'bg-yellow-500' : 'bg-gray-500'
                          }`}></div>
                          <span className="font-medium text-sm">{call.candidate}</span>
                        </div>
                        <Badge className={getStatusColor(call.status)}>
                          {call.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {call.role} • {call.duration}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <Badge className={getEmotionColor(call.emotion)}>
                          {call.emotion}
                        </Badge>
                        {call.score && (
                          <span className={`text-xs font-semibold ${getScoreColor(call.score)}`}>
                            {call.score}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call Details */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="details" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Call Details</TabsTrigger>
                <TabsTrigger value="transcript">Live Transcript</TabsTrigger>
                <TabsTrigger value="analytics">Real-time Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-6">
                {selectedCallData ? (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{selectedCallData.candidate}</span>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(selectedCallData.status)}>
                            {selectedCallData.status}
                          </Badge>
                          <Badge className={getEmotionColor(selectedCallData.emotion)}>
                            {selectedCallData.emotion}
                          </Badge>
                        </div>
                      </CardTitle>
                      <CardDescription>
                        {selectedCallData.role} • Duration: {selectedCallData.duration}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Current Question</h4>
                          <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
                            <p className="text-sm">{selectedCallData.currentQuestion}</p>
                          </div>
                        </div>
                        
                        {selectedCallData.score && (
                          <div>
                            <h4 className="font-semibold mb-2">Current Score</h4>
                            <div className="flex items-center space-x-4">
                              <div className="flex-1">
                                <Progress value={selectedCallData.score} className="h-2" />
                              </div>
                              <span className={`text-lg font-bold ${getScoreColor(selectedCallData.score)}`}>
                                {selectedCallData.score}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Volume2 className="w-4 h-4 mr-2" />
                            Listen In
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Send Message
                          </Button>
                          <Button variant="outline" size="sm">
                            <PhoneOff className="w-4 h-4 mr-2" />
                            End Call
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <Phone className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 dark:text-slate-300">
                          Select a call to view details
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="transcript" className="space-y-6">
                {selectedCallData ? (
                  <Card>
                    <CardHeader>
                      <CardTitle>Live Transcript</CardTitle>
                      <CardDescription>
                        Real-time conversation transcript
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {selectedCallData.transcript.map((line, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-lg ${
                              line.startsWith('Interviewer:')
                                ? 'bg-blue-50 dark:bg-blue-900/20'
                                : 'bg-green-50 dark:bg-green-900/20'
                            }`}
                          >
                            <p className="text-sm">{line}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <MessageSquare className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 dark:text-slate-300">
                          Select a call to view transcript
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                {selectedCallData ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Speech Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium">Clarity</span>
                              <span className="text-sm font-bold text-blue-600">85%</span>
                            </div>
                            <Progress value={85} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium">Confidence</span>
                              <span className="text-sm font-bold text-green-600">78%</span>
                            </div>
                            <Progress value={78} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium">Pace</span>
                              <span className="text-sm font-bold text-yellow-600">72%</span>
                            </div>
                            <Progress value={72} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Emotional Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Confidence</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-green-500"></div>
                              </div>
                              <span className="text-sm font-medium">High</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Engagement</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div className="h-full w-4/5 bg-blue-500"></div>
                              </div>
                              <span className="text-sm font-medium">High</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Stress</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div className="h-full w-1/4 bg-yellow-500"></div>
                              </div>
                              <span className="text-sm font-medium">Low</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <BarChart3 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 dark:text-slate-300">
                          Select a call to view analytics
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}