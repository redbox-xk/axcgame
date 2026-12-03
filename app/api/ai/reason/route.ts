// AUREXIA AI - Reasoning Engine API

import { NextRequest, NextResponse } from 'next/server'
import { getAICore } from '@/lib/ai-core'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, query } = body

    if (!userId || !query) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, query' },
        { status: 400 }
      )
    }

    const aiCore = getAICore()
    const result = await aiCore.reason(userId, query)

    return NextResponse.json({
      success: true,
      reasoning: result.reasoning,
      conclusion: result.conclusion,
      recommendations: result.recommendations,
      confidenceScore: result.confidenceScore,
    })
  } catch (error: any) {
    console.error('[AI] Reasoning error:', error)
    return NextResponse.json(
      { error: error.message || 'Reasoning failed' },
      { status: 500 }
    )
  }
}
