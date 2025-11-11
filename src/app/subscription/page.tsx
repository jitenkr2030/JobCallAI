'use client'

import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Crown,
  Star,
  Zap,
  Users,
  FileText,
  Headphones,
  TrendingUp
} from "lucide-react"

interface Plan {
  id: string
  name: string
  description: string
  price: number
  currency: string
  interval: 'MONTHLY' | 'YEARLY'
  features: any
  isActive: boolean
  isPublic: boolean
}

interface Subscription {
  id: string
  status: string
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  trialEnd?: string
  plan: Plan
}

export default function SubscriptionPage() {
  const { data: session } = useSession()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [upgrading, setUpgrading] = useState<string | null>(null)
  const [canceling, setCanceling] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'warning', text: string } | null>(null)

  useEffect(() => {
    if (session) {
      fetchSubscription()
      fetchPlans()
    }
  }, [session])

  const fetchSubscription = async () => {
    try {
      const response = await fetch('/api/subscription')
      if (response.ok) {
        const data = await response.json()
        setSubscription(data)
      }
    } catch (error) {
      console.error('Error fetching subscription:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPlans = async () => {
    try {
      const response = await fetch('/api/plans?public=true')
      if (response.ok) {
        const data = await response.json()
        setPlans(data)
      }
    } catch (error) {
      console.error('Error fetching plans:', error)
    }
  }

  const handleUpgrade = async (planId: string) => {
    setUpgrading(planId)
    setMessage(null)

    try {
      const response = await fetch('/api/subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planId }),
      })

      if (response.ok) {
        const data = await response.json()
        setSubscription(data.subscription)
        setMessage({ type: 'success', text: 'Subscription upgraded successfully!' })
      } else {
        const error = await response.json()
        setMessage({ type: 'error', text: error.error || 'Failed to upgrade subscription' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to upgrade subscription' })
    } finally {
      setUpgrading(null)
    }
  }

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel your subscription? It will remain active until the end of your current billing period.')) {
      return
    }

    setCanceling(true)
    setMessage(null)

    try {
      const response = await fetch('/api/subscription', {
        method: 'DELETE',
      })

      if (response.ok) {
        const data = await response.json()
        setSubscription(data)
        setMessage({ type: 'warning', text: 'Subscription will be canceled at the end of your current billing period.' })
      } else {
        const error = await response.json()
        setMessage({ type: 'error', text: error.error || 'Failed to cancel subscription' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to cancel subscription' })
    } finally {
      setCanceling(false)
    }
  }

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case 'starter':
        return <Star className="w-6 h-6 text-blue-600" />
      case 'professional':
        return <Zap className="w-6 h-6 text-purple-600" />
      case 'executive':
        return <Crown className="w-6 h-6 text-yellow-600" />
      default:
        return <CreditCard className="w-6 h-6 text-slate-600" />
    }
  }

  const getFeatureIcon = (featureKey: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      interviewsPerMonth: <Mic className="w-4 h-4" />,
      aiAnalysis: <TrendingUp className="w-4 h-4" />,
      mentorshipAccess: <Users className="w-4 h-4" />,
      resumeReview: <FileText className="w-4 h-4" />,
      careerCoaching: <Headphones className="w-4 h-4" />,
      prioritySupport: <CheckCircle className="w-4 h-4" />
    }
    return iconMap[featureKey] || <CheckCircle className="w-4 h-4" />
  }

  const formatFeatureName = (key: string) => {
    return key.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }

  const formatFeatureValue = (key: string, value: any) => {
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No'
    }
    if (value === 'unlimited') {
      return 'Unlimited'
    }
    if (typeof value === 'number') {
      return value.toString()
    }
    return value
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">Loading subscription...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Subscription Management
            </h1>
            <p className="text-slate-600 dark:text-slate-300">
              Choose the perfect plan for your interview preparation journey
            </p>
          </div>

          {message && (
            <Alert className={`mb-6 ${
              message.type === 'success' ? 'border-green-200 bg-green-50' :
              message.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
              'border-red-200 bg-red-50'
            }`}>
              <AlertDescription className={
                message.type === 'success' ? 'text-green-800' :
                message.type === 'warning' ? 'text-yellow-800' :
                'text-red-800'
              }>
                {message.text}
              </AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="plans" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="plans">Available Plans</TabsTrigger>
              <TabsTrigger value="current">Current Subscription</TabsTrigger>
            </TabsList>

            <TabsContent value="plans" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                  const isCurrentPlan = subscription?.plan.id === plan.id
                  const isUpgrade = subscription && subscription.plan.price < plan.price

                  return (
                    <Card key={plan.id} className={`relative ${isCurrentPlan ? 'border-primary shadow-lg' : ''}`}>
                      {isCurrentPlan && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-primary text-primary-foreground">
                            Current Plan
                          </Badge>
                        </div>
                      )}
                      
                      <CardHeader className="text-center pb-4">
                        <div className="flex justify-center mb-4">
                          {getPlanIcon(plan.name)}
                        </div>
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                        <div className="mt-4">
                          <span className="text-4xl font-bold">
                            ${plan.price === 0 ? 'Free' : `$${plan.price}`}
                          </span>
                          {plan.price > 0 && (
                            <span className="text-slate-600 dark:text-slate-300">
                              /{plan.interval === 'YEARLY' ? 'year' : 'month'}
                            </span>
                          )}
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {Object.entries(plan.features).map(([key, value]) => (
                            <div key={key} className="flex items-center space-x-3">
                              {getFeatureIcon(key)}
                              <div className="flex-1">
                                <div className="text-sm font-medium">
                                  {formatFeatureName(key.replace(/([A-Z])/g, ' $1').trim())}
                                </div>
                                <div className="text-xs text-slate-600 dark:text-slate-300">
                                  {formatFeatureValue(key, value)}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <Button
                          className="w-full mt-6"
                          variant={isCurrentPlan ? "outline" : "default"}
                          disabled={upgrading === plan.id || isCurrentPlan}
                          onClick={() => handleUpgrade(plan.id)}
                        >
                          {upgrading === plan.id ? 'Processing...' :
                           isCurrentPlan ? 'Current Plan' :
                           isUpgrade ? 'Upgrade Plan' : 'Get Started'}
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="current" className="space-y-6">
              {subscription ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        {getPlanIcon(subscription.plan.name)}
                        <span>Current Subscription</span>
                      </CardTitle>
                      <CardDescription>
                        Manage your subscription and billing information
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Plan</span>
                        <Badge variant="outline">{subscription.plan.name}</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Status</span>
                        <div className="flex items-center space-x-2">
                          {subscription.status === 'ACTIVE' ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : subscription.status === 'TRIAL' ? (
                            <AlertTriangle className="w-4 h-4 text-yellow-600" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                          <Badge className={
                            subscription.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                            subscription.status === 'TRIAL' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }>
                            {subscription.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Price</span>
                        <span className="font-semibold">
                          ${subscription.plan.price === 0 ? 'Free' : `$${subscription.plan.price}/${subscription.plan.interval === 'YEARLY' ? 'year' : 'month'}`}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Current Period</span>
                        <span className="text-sm">
                          {new Date(subscription.currentPeriodStart).toLocaleDateString()} - {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                        </span>
                      </div>

                      {subscription.trialEnd && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Trial Ends</span>
                          <span className="text-sm text-yellow-600">
                            {new Date(subscription.trialEnd).toLocaleDateString()}
                          </span>
                        </div>
                      )}

                      {subscription.cancelAtPeriodEnd && (
                        <Alert className="border-yellow-200 bg-yellow-50">
                          <AlertDescription className="text-yellow-800">
                            Your subscription will be canceled at the end of your current billing period.
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex space-x-2 pt-4">
                        {!subscription.cancelAtPeriodEnd && subscription.plan.price > 0 && (
                          <Button
                            variant="outline"
                            onClick={handleCancel}
                            disabled={canceling}
                          >
                            {canceling ? 'Canceling...' : 'Cancel Subscription'}
                          </Button>
                        )}
                        <Button variant="outline">
                          Update Payment Method
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Usage Overview</CardTitle>
                      <CardDescription>
                        Track your usage against plan limits
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(subscription.plan.features).map(([key, value]) => {
                          if (key === 'feedbackDetail' || key === 'industries') return null
                          
                          return (
                            <div key={key} className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                {getFeatureIcon(key)}
                                <span className="text-sm font-medium">
                                  {formatFeatureName(key.replace(/([A-Z])/g, ' $1').trim())}
                                </span>
                              </div>
                              <span className="text-sm text-slate-600 dark:text-slate-300">
                                {formatFeatureValue(key, value)}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <CreditCard className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600 dark:text-slate-300">
                        You don't have an active subscription. Choose a plan to get started.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}