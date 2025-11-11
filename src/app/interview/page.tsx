'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Play, 
  Pause, 
  Clock,
  User,
  MessageSquare,
  Volume2,
  VolumeX
} from "lucide-react"

interface Question {
  id: string
  text: string
  type: string
  category: string
  difficulty: string
}

interface InterviewState {
  status: 'waiting' | 'introduction' | 'question' | 'listening' | 'analyzing' | 'completed'
  currentQuestionIndex: number
  questions: Question[]
  answers: string[]
  startTime: Date | null
  duration: number
}

export default function InterviewPage() {
  const [interviewState, setInterviewState] = useState<InterviewState>({
    status: 'waiting',
    currentQuestionIndex: 0,
    questions: [
      {
        id: '1',
        text: 'Tell me about your experience with Python and what projects you\'ve worked on.',
        type: 'TECHNICAL',
        category: 'Python',
        difficulty: 'MEDIUM'
      },
      {
        id: '2',
        text: 'How do you handle tight deadlines and pressure in your work?',
        type: 'BEHAVIORAL',
        category: 'Stress Management',
        difficulty: 'MEDIUM'
      },
      {
        id: '3',
        text: 'Can you explain the difference between REST and GraphQL APIs?',
        type: 'TECHNICAL',
        category: 'API Design',
        difficulty: 'HARD'
      },
      {
        id: '4',
        text: 'Describe a situation where you had to work with a difficult team member.',
        type: 'SITUATIONAL',
        category: 'Teamwork',
        difficulty: 'MEDIUM'
      },
      {
        id: '5',
        text: 'What are your career goals for the next 5 years?',
        type: 'BEHAVIORAL',
        category: 'Career Goals',
        difficulty: 'EASY'
      }
    ],
    answers: [],
    startTime: null,
    duration: 0
  })

  const [isMuted, setIsMuted] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [analysisProgress, setAnalysisProgress] = useState(0)
  
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    if (interviewState.status === 'question' && interviewState.startTime) {
      const timer = setInterval(() => {
        setInterviewState(prev => ({
          ...prev,
          duration: Math.floor((Date.now() - prev.startTime!.getTime()) / 1000)
        }))
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [interviewState.status, interviewState.startTime])

  useEffect(() => {
    if (interviewState.status === 'analyzing') {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 200)

      return () => clearInterval(interval)
    }
  }, [interviewState.status])

  const startInterview = () => {
    setInterviewState(prev => ({
      ...prev,
      status: 'introduction',
      startTime: new Date()
    }))
    
    // Simulate AI voice introduction
    setTimeout(() => {
      setInterviewState(prev => ({
        ...prev,
        status: 'question'
      }))
    }, 3000)
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      // Setup audio context for visualization
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const analyser = audioContext.createAnalyser()
      const source = audioContext.createMediaStreamSource(stream)
      
      source.connect(analyser)
      analyser.fftSize = 256
      
      audioContextRef.current = audioContext
      analyserRef.current = analyser
      
      setIsRecording(true)
      setInterviewState(prev => ({ ...prev, status: 'listening' }))
      
      // Start audio level visualization
      visualizeAudio()
      
      // Simulate speech recognition
      simulateSpeechRecognition()
      
    } catch (error) {
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    setIsRecording(false)
    setInterviewState(prev => ({ ...prev, status: 'analyzing' }))
    setAnalysisProgress(0)
    
    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
    
    // Simulate analysis completion
    setTimeout(() => {
      setInterviewState(prev => {
        const nextIndex = prev.currentQuestionIndex + 1
        if (nextIndex >= prev.questions.length) {
          return { ...prev, status: 'completed' }
        }
        return {
          ...prev,
          status: 'question',
          currentQuestionIndex: nextIndex,
          answers: [...prev.answers, transcript]
        }
      })
      setTranscript('')
    }, 2000)
  }

  const visualizeAudio = () => {
    if (!analyserRef.current) return
    
    const analyser = analyserRef.current
    const dataArray = new Uint8Array(analyser.frequencyBinCount)
    
    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray)
      const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length
      setAudioLevel(Math.min(100, (average / 255) * 100))
      
      animationFrameRef.current = requestAnimationFrame(updateLevel)
    }
    
    updateLevel()
  }

  const simulateSpeechRecognition = () => {
    const responses = [
      "I have extensive experience with Python, having worked on several projects including a web scraping tool for e-commerce price monitoring and a data analysis pipeline for financial forecasting. I'm particularly proficient in Django for web development and pandas for data manipulation.",
      "When facing tight deadlines, I prioritize tasks based on impact and urgency. I break down large projects into smaller, manageable tasks and focus on delivering the most critical features first. I also communicate proactively with stakeholders about progress and any potential roadblocks.",
      "REST is an architectural style that uses standard HTTP methods like GET, POST, PUT, DELETE and typically returns JSON or XML data. GraphQL is a query language that allows clients to request exactly the data they need, reducing over-fetching. REST has multiple endpoints while GraphQL typically has a single endpoint.",
      "In my previous role, I worked with a team member who had a different working style and was often resistant to new ideas. I scheduled a one-on-one meeting to understand their perspective and found common ground. We established clear communication channels and agreed on a compromise that incorporated both our approaches.",
      "In the next 5 years, I aim to grow into a senior technical leadership role. I want to deepen my expertise in system architecture and mentor junior developers. I'm also interested in exploring emerging technologies like AI and machine learning to stay at the forefront of the industry."
    ]
    
    const currentResponse = responses[interviewState.currentQuestionIndex]
    let currentIndex = 0
    
    const typeResponse = () => {
      if (currentIndex < currentResponse.length) {
        setTranscript(currentResponse.substring(0, currentIndex + 1))
        currentIndex++
        setTimeout(typeResponse, 50)
      }
    }
    
    setTimeout(typeResponse, 1000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getStatusMessage = () => {
    switch (interviewState.status) {
      case 'waiting':
        return 'Ready to start your AI interview'
      case 'introduction':
        return 'AI is introducing the interview...'
      case 'question':
        return 'AI is asking the question...'
      case 'listening':
        return 'Listening to your response...'
      case 'analyzing':
        return 'Analyzing your response...'
      case 'completed':
        return 'Interview completed successfully!'
      default:
        return ''
    }
  }

  const currentQuestion = interviewState.questions[interviewState.currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            JobCall AI Interview
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Software Engineer Position
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Status Card */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Interview Status
                  </CardTitle>
                  <CardDescription>{getStatusMessage()}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono">{formatTime(interviewState.duration)}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Badge variant="outline">
                    Question {interviewState.currentQuestionIndex + 1} of {interviewState.questions.length}
                  </Badge>
                  <Progress 
                    value={((interviewState.currentQuestionIndex + 1) / interviewState.questions.length) * 100} 
                    className="w-48"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600 dark:text-slate-300">AI Voice</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Question Card */}
          {interviewState.status !== 'waiting' && interviewState.status !== 'completed' && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Current Question
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <p className="text-lg">{currentQuestion?.text}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{currentQuestion?.type}</Badge>
                    <Badge variant="outline">{currentQuestion?.category}</Badge>
                    <Badge 
                      className={
                        currentQuestion?.difficulty === 'EASY' ? 'bg-green-100 text-green-800' :
                        currentQuestion?.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }
                    >
                      {currentQuestion?.difficulty}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Response Area */}
          {interviewState.status === 'listening' && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="w-5 h-5" />
                  Your Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg min-h-[120px]">
                    <p className="text-slate-700 dark:text-slate-300">{transcript}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-red-600 dark:text-red-400">Recording</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-red-500 transition-all duration-100"
                          style={{ width: `${audioLevel}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Progress */}
          {interviewState.status === 'analyzing' && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Analyzing Response</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={analysisProgress} className="w-full" />
                  <p className="text-sm text-slate-600 dark:text-slate-300 text-center">
                    AI is analyzing your response for clarity, confidence, and technical accuracy...
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Completion Message */}
          {interviewState.status === 'completed' && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-center text-green-600">Interview Completed!</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <p className="text-lg">
                    Thank you for completing the JobCall AI interview.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    Your responses have been analyzed and a detailed report will be generated.
                  </p>
                  <Alert>
                    <AlertDescription>
                      Your interview results will be shared with the hiring team within 24 hours.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Control Buttons */}
          <div className="flex justify-center gap-4">
            {interviewState.status === 'waiting' && (
              <Button size="lg" onClick={startInterview}>
                <Phone className="w-5 h-5 mr-2" />
                Start Interview
              </Button>
            )}
            
            {interviewState.status === 'question' && (
              <Button size="lg" onClick={startRecording}>
                <Mic className="w-5 h-5 mr-2" />
                Start Recording
              </Button>
            )}
            
            {interviewState.status === 'listening' && (
              <Button size="lg" variant="destructive" onClick={stopRecording}>
                <MicOff className="w-5 h-5 mr-2" />
                Stop Recording
              </Button>
            )}
            
            {interviewState.status === 'completed' && (
              <Button size="lg" asChild>
                <a href="/">Return to Home</a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}