import { NextRequest, NextResponse } from 'next/server'
import { matchmakingEngine } from '@/lib/matchmaking-engine'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { playerId, matchType } = body

    if (!playerId || !matchType) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (matchType === '1v1') {
      matchmakingEngine.joinQueue1v1(playerId)
    } else if (matchType === '3v3') {
      matchmakingEngine.joinQueue3v3(playerId)
    } else {
      return NextResponse.json({ error: 'Invalid match type' }, { status: 400 })
    }

    return NextResponse.json(
      {
        success: true,
        message: `Joined ${matchType} queue`,
        onlineCount: matchmakingEngine.getOnlineCount(),
        queueStats: matchmakingEngine.getQueueStats(),
      },
      { status: 200 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const stats = matchmakingEngine.getQueueStats()
    const onlineCount = matchmakingEngine.getOnlineCount()

    return NextResponse.json(
      {
        onlineCount,
        queueStats: stats,
        timestamp: Date.now(),
      },
      { status: 200 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
