import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, role, companyName } = body

    // Validate required fields
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: 'Name, email, password, and role are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const userData: any = {
      name,
      email,
      role,
      status: 'ACTIVE',
      emailVerified: false
    }

    // If company admin, create company first
    if (role === 'COMPANY_ADMIN' && companyName) {
      const company = await db.company.create({
        data: {
          name: companyName,
          adminId: '' // Will be updated after user creation
        }
      })
      userData.companyId = company.id
    }

    const user = await db.user.create({
      data: userData
    })

    // Update company admin reference
    if (role === 'COMPANY_ADMIN' && user.companyId) {
      await db.company.update({
        where: { id: user.companyId },
        data: { adminId: user.id }
      })
    }

    // Create default subscription (free trial)
    const trialEndDate = new Date()
    trialEndDate.setDate(trialEndDate.getDate() + 14) // 14-day trial

    await db.subscription.create({
      data: {
        userId: user.id,
        planId: 'starter', // Default plan ID
        status: 'TRIAL',
        currentPeriodStart: new Date(),
        currentPeriodEnd: trialEndDate,
        trialEnd: trialEndDate
      }
    })

    // Create default plans if they don't exist
    await createDefaultPlans()

    return NextResponse.json(
      { 
        message: 'User created successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

async function createDefaultPlans() {
  const plansCount = await db.plan.count()
  if (plansCount > 0) return

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for individuals starting their interview journey',
      price: 0,
      currency: 'USD',
      interval: 'MONTHLY',
      features: JSON.stringify({
        interviewsPerMonth: 5,
        aiAnalysis: true,
        feedbackDetail: 'basic',
        industries: ['Technology'],
        mentorshipAccess: false,
        resumeReview: false,
        careerCoaching: false,
        prioritySupport: false
      }),
      isActive: true,
      isPublic: true
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'For serious job seekers who want comprehensive preparation',
      price: 29.99,
      currency: 'USD',
      interval: 'MONTHLY',
      features: JSON.stringify({
        interviewsPerMonth: 20,
        aiAnalysis: true,
        feedbackDetail: 'detailed',
        industries: ['Technology', 'Finance', 'Healthcare'],
        mentorshipAccess: true,
        resumeReview: true,
        careerCoaching: false,
        prioritySupport: true
      }),
      isActive: true,
      isPublic: true
    },
    {
      id: 'executive',
      name: 'Executive',
      description: 'Premium package for executives and senior professionals',
      price: 99.99,
      currency: 'USD',
      interval: 'MONTHLY',
      features: JSON.stringify({
        interviewsPerMonth: 'unlimited',
        aiAnalysis: true,
        feedbackDetail: 'comprehensive',
        industries: 'all',
        mentorshipAccess: true,
        resumeReview: true,
        careerCoaching: true,
        prioritySupport: true
      }),
      isActive: true,
      isPublic: true
    }
  ]

  for (const plan of plans) {
    await db.plan.create({
      data: plan
    })
  }
}