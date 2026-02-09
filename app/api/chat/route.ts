import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json()
    const STUDENT_BOT_API = process.env.STUDENT_BOT_API_URL || 'http://localhost:5000/api/chat'

    console.log('Connecting to:', STUDENT_BOT_API)
    console.log('Payload:', { message, historyLength: history?.length })

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000)

    const response = await fetch(STUDENT_BOT_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    const data = await response.json()
    console.log('Bot response:', data)

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error || 'Bot API error' },
        { status: response.status }
      )
    }

    return NextResponse.json({ response: data.response || data.message || data.answer || JSON.stringify(data) })
  } catch (error: any) {
    console.error('Connection failed:', error)
    return NextResponse.json(
      { error: `Bot API connection failed: ${error.message}` },
      { status: 500 }
    )
  }
}
