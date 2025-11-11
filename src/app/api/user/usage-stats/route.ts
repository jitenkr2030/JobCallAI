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

    // Get current month
    const now = new Date()
    const currentMonth = now.toISOString().slice(0, 7) // YYYY-MM format

    // Fetch user's interviews
    const interviews = await db.interview.findMany({
      where: { candidateId: session.user.id },
      include: {
        report: {
          select: {
            overallScore: true
          }
        }
      }
    })

    // Calculate statistics
    const totalInterviews = interviews.length
    const thisMonthInterviews = interviews.filter(interview => {
      const interviewMonth = interview.createdAt.toISOString().slice(0, 7)
      return interviewMonth === currentMonth
    }).length

    // Calculate average score
    const completedInterviewsWithScores = interviews.filter(
      interview => interview.status === 'COMPLETED' && interview.report?.overallScore
    )
    
    const averageScore = completedInterviewsWithScores.length > 0
      ? Math.round(
          completedInterviewsWithScores.reduce((sum, interview) => 
            sum + (interview.report?.overallScore || 0), 0
          ) / completedInterviewsWithScores.length
        )
      : 0

    // Calculate completion rate
    const completedInterviews = interviews.filter(
      interview => interview.status === 'COMPLETED'
    ).length
    
    const completionRate = totalInterviews > 0
      ? Math.round((completedInterviews / totalInterviews) * 100)
      : 0

    const stats = {
      totalInterviews,
      thisMonthInterviews,
      averageScore,
      completionRate
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching usage stats:', error)
    return NextResponse.json({ error: 'Failed to fetch usage stats' }, { status: 500 })
  }
}