'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Plus, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  Phone, 
  Play, 
  Pause, 
  Download,
  Eye,
  Edit,
  Trash2
} from "lucide-react"

export default function Dashboard() {
  const [isCreateTemplateOpen, setIsCreateTemplateOpen] = useState(false)
  const [newTemplate, setNewTemplate] = useState({
    title: '',
    description: '',
    role: '',
    difficulty: 'MEDIUM',
    topics: '',
    questions: []
  })

  const mockTemplates = [
    {
      id: '1',
      title: 'Software Engineer',
      role: 'Software Engineer',
      difficulty: 'MEDIUM',
      topics: ['Python', 'Algorithms', 'System Design'],
      questions: 8,
      isActive: true,
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'Product Manager',
      role: 'Product Manager',
      difficulty: 'HARD',
      topics: ['Strategy', 'Leadership', 'Analytics'],
      questions: 10,
      isActive: true,
      createdAt: '2024-01-10'
    },
    {
      id: '3',
      title: 'Sales Representative',
      role: 'Sales',
      difficulty: 'EASY',
      topics: ['Communication', 'Negotiation', 'CRM'],
      questions: 6,
      isActive: false,
      createdAt: '2024-01-05'
    }
  ]

  const mockInterviews = [
    {
      id: '1',
      candidate: 'John Doe',
      role: 'Software Engineer',
      status: 'COMPLETED',
      scheduledAt: '2024-01-20 10:00',
      duration: '8m 25s',
      score: 82
    },
    {
      id: '2',
      candidate: 'Jane Smith',
      role: 'Product Manager',
      status: 'IN_PROGRESS',
      scheduledAt: '2024-01-20 11:00',
      duration: '5m 12s',
      score: null
    },
    {
      id: '3',
      candidate: 'Bob Johnson',
      role: 'Sales Representative',
      status: 'SCHEDULED',
      scheduledAt: '2024-01-20 14:00',
      duration: null,
      score: null
    }
  ]

  const handleCreateTemplate = () => {
    console.log('Creating template:', newTemplate)
    setIsCreateTemplateOpen(false)
    setNewTemplate({
      title: '',
      description: '',
      role: '',
      difficulty: 'MEDIUM',
      topics: '',
      questions: []
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800'
      case 'SCHEDULED': return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY': return 'bg-green-100 text-green-800'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800'
      case 'HARD': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                JobCall AI Dashboard
              </h1>
              <Badge variant="secondary">Admin</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Interviews</CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Candidates</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground">+8% from last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Score</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78.5</div>
              <p className="text-xs text-muted-foreground">+2.1 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Templates</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">3 active this week</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="interviews" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="interviews">Interviews</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Interviews Tab */}
          <TabsContent value="interviews" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Recent Interviews</h2>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Schedule Interview
              </Button>
            </div>

            <div className="grid gap-4">
              {mockInterviews.map((interview) => (
                <Card key={interview.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{interview.candidate}</h3>
                          <p className="text-sm text-muted-foreground">{interview.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className={getStatusColor(interview.status)}>
                          {interview.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {interview.scheduledAt}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {interview.duration || 'Not started'}
                        </div>
                        {interview.score && (
                          <div className="text-sm font-semibold">
                            Score: {interview.score}
                          </div>
                        )}
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href={`/reports/${interview.id}`}>
                              <Eye className="w-4 h-4" />
                            </a>
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Interview Templates</h2>
              <Dialog open={isCreateTemplateOpen} onOpenChange={setIsCreateTemplateOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Template
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create Interview Template</DialogTitle>
                    <DialogDescription>
                      Create a new interview template with custom questions and settings.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Template Title</Label>
                      <Input
                        id="title"
                        value={newTemplate.title}
                        onChange={(e) => setNewTemplate({...newTemplate, title: e.target.value})}
                        placeholder="e.g., Software Engineer Interview"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newTemplate.description}
                        onChange={(e) => setNewTemplate({...newTemplate, description: e.target.value})}
                        placeholder="Brief description of the interview template"
                      />
                    </div>
                    <div>
                      <Label htmlFor="role">Job Role</Label>
                      <Input
                        id="role"
                        value={newTemplate.role}
                        onChange={(e) => setNewTemplate({...newTemplate, role: e.target.value})}
                        placeholder="e.g., Software Engineer"
                      />
                    </div>
                    <div>
                      <Label htmlFor="difficulty">Difficulty</Label>
                      <Select value={newTemplate.difficulty} onValueChange={(value) => setNewTemplate({...newTemplate, difficulty: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EASY">Easy</SelectItem>
                          <SelectItem value="MEDIUM">Medium</SelectItem>
                          <SelectItem value="HARD">Hard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="topics">Topics (comma-separated)</Label>
                      <Input
                        id="topics"
                        value={newTemplate.topics}
                        onChange={(e) => setNewTemplate({...newTemplate, topics: e.target.value})}
                        placeholder="e.g., Python, Algorithms, System Design"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsCreateTemplateOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateTemplate}>
                        Create Template
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {mockTemplates.map((template) => (
                <Card key={template.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{template.title}</h3>
                          <Badge className={getDifficultyColor(template.difficulty)}>
                            {template.difficulty}
                          </Badge>
                          {template.isActive && (
                            <Badge variant="outline">Active</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{template.role}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{template.questions} questions</span>
                          <span>•</span>
                          <span>{template.topics.join(', ')}</span>
                          <span>•</span>
                          <span>Created {template.createdAt}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Play className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Interview Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Interview Status Distribution</CardTitle>
                  <CardDescription>Overview of current interview statuses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Completed</span>
                      <span className="font-semibold">89 (57%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>In Progress</span>
                      <span className="font-semibold">23 (15%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Scheduled</span>
                      <span className="font-semibold">44 (28%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Score Distribution</CardTitle>
                  <CardDescription>Candidate performance overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Excellent (90-100)</span>
                      <span className="font-semibold">12 (13%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Good (80-89)</span>
                      <span className="font-semibold">35 (39%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Average (70-79)</span>
                      <span className="font-semibold">28 (31%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Below Average (&lt;70)</span>
                      <span className="font-semibold">14 (16%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}