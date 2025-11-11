import { NextRequest, NextResponse } from 'next/server'

// Configuration for Microsoft Call Center AI
const CALL_CENTER_AI_URL = process.env.CALL_CENTER_AI_URL || 'http://localhost:8000'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidateId, templateId, phone_number, bot_name, bot_company } = body

    if (!candidateId || !templateId || !phone_number) {
      return NextResponse.json(
        { error: 'Candidate ID, Template ID, and phone number are required' },
        { status: 400 }
      )
    }

    // Forward the request to Microsoft Call Center AI
    const callResponse = await fetch(`${CALL_CENTER_AI_URL}/call`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phone_number,
        bot_name: bot_name || 'JobCall AI',
        bot_company: bot_company || 'AI Interviews',
        // Additional parameters for Microsoft Call Center AI
        voice: 'en-US-JennyNeural',
        language: 'en-US',
        // Interview-specific parameters
        context: 'job_interview',
        template_id: templateId,
        candidate_id: candidateId
      })
    })

    if (!callResponse.ok) {
      const errorText = await callResponse.text()
      console.error('Call Center AI error:', errorText)
      return NextResponse.json(
        { error: 'Failed to initiate call with Call Center AI' },
        { status: callResponse.status }
      )
    }

    const callData = await callResponse.json()

    // Return the response with additional metadata
    return NextResponse.json({
      ...callData,
      integration: 'microsoft-call-center-ai',
      timestamp: new Date().toISOString(),
      frontend_url: `${process.env.NEXTAUTH_URL}/interview/${callData.call_id}`
    })

  } catch (error) {
    console.error('Error initiating call:', error)
    return NextResponse.json(
      { error: 'Failed to initiate call' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const callId = searchParams.get('call_id')
    const phoneNumber = searchParams.get('phone_number')

    if (!callId && !phoneNumber) {
      return NextResponse.json(
        { error: 'Call ID or phone number is required' },
        { status: 400 }
      )
    }

    // Forward the request to Microsoft Call Center AI
    const url = callId 
      ? `${CALL_CENTER_AI_URL}/call/${callId}`
      : `${CALL_CENTER_AI_URL}/call?phone_number=${phoneNumber}`

    const response = await fetch(url)
    
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch call data' },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)

  } catch (error) {
    console.error('Error fetching call data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch call data' },
      { status: 500 }
    )
  }
}