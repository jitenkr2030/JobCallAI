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

    const subscription = await db.subscription.findUnique({
      where: { userId: session.user.id },
      include: {
        plan: true
      }
    })

    if (!subscription) {
      return NextResponse.json({ error: 'Subscription not found' }, { status: 404 })
    }

    return NextResponse.json(subscription)
  } catch (error) {
    console.error('Error fetching subscription:', error)
    return NextResponse.json({ error: 'Failed to fetch subscription' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { planId, paymentMethodId } = body

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 })
    }

    // Get plan details
    const plan = await db.plan.findUnique({
      where: { id: planId, isActive: true, isPublic: true }
    })

    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 })
    }

    // Calculate subscription dates
    const now = new Date()
    const currentPeriodEnd = new Date()
    currentPeriodEnd.setMonth(currentPeriodEnd.getMonth() + (plan.interval === 'YEARLY' ? 12 : 1))

    // Create or update subscription
    const existingSubscription = await db.subscription.findUnique({
      where: { userId: session.user.id }
    })

    let subscription
    if (existingSubscription) {
      // Upgrade subscription
      subscription = await db.subscription.update({
        where: { userId: session.user.id },
        data: {
          planId,
          status: 'ACTIVE',
          currentPeriodStart: now,
          currentPeriodEnd,
          cancelAtPeriodEnd: false
        },
        include: {
          plan: true
        }
      })
    } else {
      // Create new subscription
      subscription = await db.subscription.create({
        data: {
          userId: session.user.id,
          planId,
          status: 'ACTIVE',
          currentPeriodStart: now,
          currentPeriodEnd
        },
        include: {
          plan: true
        }
      })
    }

    // Create payment record (in a real app, this would integrate with Stripe)
    const payment = await db.payment.create({
      data: {
        userId: session.user.id,
        subscriptionId: subscription.id,
        amount: plan.price,
        currency: plan.currency,
        status: 'SUCCEEDED',
        description: `Subscription to ${plan.name} plan`,
        metadata: {
          planId: plan.id,
          planName: plan.name
        }
      }
    })

    return NextResponse.json({ subscription, payment })
  } catch (error) {
    console.error('Error creating subscription:', error)
    return NextResponse.json({ error: 'Failed to create subscription' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const subscription = await db.subscription.findUnique({
      where: { userId: session.user.id }
    })

    if (!subscription) {
      return NextResponse.json({ error: 'Subscription not found' }, { status: 404 })
    }

    // Cancel subscription at period end
    const updatedSubscription = await db.subscription.update({
      where: { userId: session.user.id },
      data: {
        cancelAtPeriodEnd: true
      },
      include: {
        plan: true
      }
    })

    return NextResponse.json(updatedSubscription)
  } catch (error) {
    console.error('Error canceling subscription:', error)
    return NextResponse.json({ error: 'Failed to cancel subscription' }, { status: 500 })
  }
}