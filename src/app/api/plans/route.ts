import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const isPublic = searchParams.get('public') === 'true'

    const where: any = { isActive: true }
    if (isPublic) {
      where.isPublic = true
    }

    const plans = await db.plan.findMany({
      where,
      orderBy: [
        { price: 'asc' },
        { name: 'asc' }
      ]
    })

    return NextResponse.json(plans)
  } catch (error) {
    console.error('Error fetching plans:', error)
    return NextResponse.json({ error: 'Failed to fetch plans' }, { status: 500 })
  }
}