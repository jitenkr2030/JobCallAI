import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { transcript, question, candidateInfo } = body

    if (!transcript || !question) {
      return NextResponse.json(
        { error: 'Transcript and question are required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create analysis prompt
    const analysisPrompt = `
You are an AI interview analyst. Analyze the following candidate response and provide detailed feedback.

Question: "${question.text}"
Question Type: ${question.type}
Question Category: ${question.category}
Question Difficulty: ${question.difficulty}

Candidate Response: "${transcript}"

Please analyze this response and provide:
1. Technical accuracy score (0-100)
2. Communication clarity score (0-100)
3. Confidence level score (0-100)
4. Emotional tone detected
5. Key strengths in the response
6. Areas for improvement
7. Relevant keywords detected
8. Overall assessment

Respond in JSON format with the following structure:
{
  "technicalScore": number,
  "clarityScore": number,
  "confidenceScore": number,
  "emotion": string,
  "strengths": string[],
  "weaknesses": string[],
  "keywords": string[],
  "assessment": string
}
`

    // Get AI analysis
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert AI interview analyst with deep knowledge of technical interviews, behavioral assessments, and communication evaluation.'
        },
        {
          role: 'user',
          content: analysisPrompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    })

    const analysisContent = completion.choices[0]?.message?.content
    
    if (!analysisContent) {
      throw new Error('No analysis content received from AI')
    }

    // Parse the JSON response
    let analysis
    try {
      analysis = JSON.parse(analysisContent)
    } catch (parseError) {
      console.error('Error parsing AI response:', parseError)
      // Fallback analysis
      analysis = {
        technicalScore: 75,
        clarityScore: 80,
        confidenceScore: 70,
        emotion: 'neutral',
        strengths: ['Clear communication', 'Relevant examples'],
        weaknesses: ['Could provide more specific details'],
        keywords: ['technical', 'experience', 'project'],
        assessment: 'The candidate provided a solid response with good communication skills.'
      }
    }

    // Calculate overall score
    const overallScore = Math.round(
      (analysis.technicalScore + analysis.clarityScore + analysis.confidenceScore) / 3
    )

    // Generate interview summary
    const summaryPrompt = `
Based on the following interview analysis, generate a comprehensive interview summary:

Candidate: ${candidateInfo?.name || 'Unknown'}
Role: ${candidateInfo?.role || 'Unknown'}
Overall Score: ${overallScore}/100
Technical Score: ${analysis.technicalScore}/100
Communication Score: ${analysis.clarityScore}/100
Confidence Score: ${analysis.confidenceScore}/100
Emotional Tone: ${analysis.emotion}
Strengths: ${analysis.strengths.join(', ')}
Weaknesses: ${analysis.weaknesses.join(', ')}
Assessment: ${analysis.assessment}

Generate a professional interview summary including:
1. Overall performance summary
2. Key strengths demonstrated
3. Areas for improvement
4. Recommendation for next steps
5. Final assessment

Keep it concise but comprehensive (3-4 paragraphs).
`

    const summaryCompletion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a professional HR interviewer who writes comprehensive interview summaries.'
        },
        {
          role: 'user',
          content: summaryPrompt
        }
      ],
      temperature: 0.5,
      max_tokens: 800
    })

    const summary = summaryCompletion.choices[0]?.message?.content || 'Interview completed successfully.'

    return NextResponse.json({
      analysis: {
        ...analysis,
        overallScore
      },
      summary,
      transcript
    })

  } catch (error) {
    console.error('Error analyzing interview response:', error)
    return NextResponse.json(
      { error: 'Failed to analyze response' },
      { status: 500 }
    )
  }
}