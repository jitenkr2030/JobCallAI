import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get('companyId')
    const isActive = searchParams.get('isActive')

    const where: any = {}
    if (companyId) where.companyId = companyId
    if (isActive !== null) where.isActive = isActive === 'true'

    const templates = await db.interviewTemplate.findMany({
      where,
      include: {
        company: true,
        creator: true,
        questions: true,
        _count: {
          select: {
            interviews: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(templates)
  } catch (error) {
    console.error('Error fetching templates:', error)
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, role, difficulty, topics, companyId, createdBy } = body

    // Validate required fields
    if (!title || !role || !companyId || !createdBy) {
      return NextResponse.json(
        { error: 'Title, role, company ID, and creator ID are required' },
        { status: 400 }
      )
    }

    const template = await db.interviewTemplate.create({
      data: {
        title,
        description,
        role,
        difficulty: difficulty || 'MEDIUM',
        topics: JSON.stringify(topics || []),
        companyId,
        createdBy
      },
      include: {
        company: true,
        creator: true
      }
    })

    return NextResponse.json(template, { status: 201 })
  } catch (error) {
    console.error('Error creating template:', error)
    return NextResponse.json(
      { error: 'Failed to create template' },
      { status: 500 }
    )
  }
}