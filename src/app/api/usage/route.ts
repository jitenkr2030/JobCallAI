import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const feature = searchParams.get('feature')
    const period = searchParams.get('period') || new Date().toISOString().slice(0, 7) // Current month YYYY-MM

    const where: any = {
      userId: session.user.id,
      period
    }

    if (feature) {
      where.feature = feature
    }

    const usageRecords = await db.usageRecord.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(usageRecords)
  } catch (error) {
    console.error('Error fetching usage:', error)
    return NextResponse.json({ error: 'Failed to fetch usage' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { feature, increment = 1, metadata } = body

    if (!feature) {
      return NextResponse.json({ error: 'Feature is required' }, { status: 400 })
    }

    // Get current period (month)
    const now = new Date()
    const period = now.toISOString().slice(0, 7) // YYYY-MM format

    // Check if usage record exists for this period
    let usageRecord = await db.usageRecord.findUnique({
      where: {
        userId_feature_period: {
          userId: session.user.id,
          feature,
          period
        }
      }
    })

    if (usageRecord) {
      // Update existing record
      usageRecord = await db.usageRecord.update({
        where: { id: usageRecord.id },
        data: {
          usage: {
            increment: increment
          },
          metadata: metadata || usageRecord.metadata
        }
      })
    } else {
      // Create new record
      usageRecord = await db.usageRecord.create({
        data: {
          userId: session.user.id,
          feature,
          usage: increment,
          period,
          metadata: metadata || {}
        }
      })
    }

    // Check if user has exceeded their plan limits
    const subscription = await db.subscription.findUnique({
      where: { userId: session.user.id },
      include: {
        plan: true
      }
    })

    if (subscription && subscription.plan) {
      const planFeatures = subscription.plan.features as any
      const limit = planFeatures[`${feature}PerMonth`]

      if (limit && limit !== 'unlimited' && usageRecord.usage > limit) {
        return NextResponse.json({
          usageRecord,
          warning: `You have exceeded your ${feature} limit for this month`,
          limitExceeded: true
        })
      }
    }

    return NextResponse.json(usageRecord)
  } catch (error) {
    console.error('Error tracking usage:', error)
    return NextResponse.json({ error: 'Failed to track usage' }, { status: 500 })
  }
}