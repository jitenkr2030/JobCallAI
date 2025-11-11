import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const interviewId = searchParams.get('interviewId')
    const candidateId = searchParams.get('candidateId')
    const companyId = searchParams.get('companyId')

    const where: any = {}
    if (interviewId) where.interviewId = interviewId
    if (candidateId) where.candidateId = candidateId
    if (companyId) where.companyId = companyId

    const reports = await db.report.findMany({
      where,
      include: {
        interview: {
          include: {
            candidate: true,
            template: true
          }
        },
        candidate: true,
        company: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(reports)
  } catch (error) {
    console.error('Error fetching reports:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reports' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      interviewId, 
      overallScore, 
      technicalScore, 
      softSkills, 
      strengths, 
      weaknesses, 
      summary, 
      recommendations, 
      nextSteps, 
      transcript 
    } = body

    // Validate required fields
    if (!interviewId || !overallScore || !technicalScore || !summary) {
      return NextResponse.json(
        { error: 'Interview ID, scores, and summary are required' },
        { status: 400 }
      )
    }

    // Get interview details
    const interview = await db.interview.findUnique({
      where: { id: interviewId },
      include: {
        candidate: true,
        company: true
      }
    })

    if (!interview) {
      return NextResponse.json(
        { error: 'Interview not found' },
        { status: 404 }
      )
    }

    // Check if report already exists
    const existingReport = await db.report.findUnique({
      where: { interviewId }
    })

    if (existingReport) {
      // Update existing report
      const report = await db.report.update({
        where: { interviewId },
        data: {
          overallScore,
          technicalScore,
          softSkills: softSkills || {},
          strengths: JSON.stringify(strengths || []),
          weaknesses: JSON.stringify(weaknesses || []),
          summary,
          recommendations: recommendations || '',
          nextSteps: nextSteps || '',
          transcript: transcript || ''
        },
        include: {
          interview: {
            include: {
              candidate: true,
              template: true
            }
          },
          candidate: true,
          company: true
        }
      })

      return NextResponse.json(report)
    } else {
      // Create new report
      const report = await db.report.create({
        data: {
          interviewId,
          candidateId: interview.candidateId,
          companyId: interview.companyId,
          overallScore,
          technicalScore,
          softSkills: softSkills || {},
          strengths: JSON.stringify(strengths || []),
          weaknesses: JSON.stringify(weaknesses || []),
          summary,
          recommendations: recommendations || '',
          nextSteps: nextSteps || '',
          transcript: transcript || ''
        },
        include: {
          interview: {
            include: {
              candidate: true,
              template: true
            }
          },
          candidate: true,
          company: true
        }
      })

      // Update interview status to completed
      await db.interview.update({
        where: { id: interviewId },
        data: {
          status: 'COMPLETED',
          completedAt: new Date()
        }
      })

      return NextResponse.json(report, { status: 201 })
    }
  } catch (error) {
    console.error('Error creating/updating report:', error)
    return NextResponse.json(
      { error: 'Failed to create/update report' },
      { status: 500 }
    )
  }
}