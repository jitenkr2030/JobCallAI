import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const companyId = searchParams.get('companyId')
    const status = searchParams.get('status')

    const where: any = {}
    if (companyId) where.companyId = companyId
    if (status) where.status = status

    const interviews = await db.interview.findMany({
      where,
      include: {
        candidate: true,
        company: true,
        template: true,
        report: true,
        answers: {
          include: {
            question: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(interviews)
  } catch (error) {
    console.error('Error fetching interviews:', error)
    return NextResponse.json(
      { error: 'Failed to fetch interviews' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidateId, templateId, scheduledAt, callType } = body

    // Validate required fields
    if (!candidateId || !templateId) {
      return NextResponse.json(
        { error: 'Candidate ID and Template ID are required' },
        { status: 400 }
      )
    }

    // Get candidate and template to validate and extract company info
    const candidate = await db.candidate.findUnique({
      where: { id: candidateId }
    })

    const template = await db.template.findUnique({
      where: { id: templateId }
    })

    if (!candidate || !template) {
      return NextResponse.json(
        { error: 'Candidate or Template not found' },
        { status: 404 }
      )
    }

    const interview = await db.interview.create({
      data: {
        candidateId,
        companyId: candidate.companyId,
        templateId,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        callType: callType || 'WEBRTC',
        status: 'SCHEDULED'
      },
      include: {
        candidate: true,
        company: true,
        template: true
      }
    })

    return NextResponse.json(interview, { status: 201 })
  } catch (error) {
    console.error('Error creating interview:', error)
    return NextResponse.json(
      { error: 'Failed to create interview' },
      { status: 500 }
    )
  }
}