import { NextRequest, NextResponse } from 'next/server'
import { trainingSystem } from '@/lib/training-system'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { playerId, characterId, difficulty, action } = body

    if (!playerId || !characterId || !difficulty) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (action === 'start') {
      const session = trainingSystem.startTraining(playerId, characterId, difficulty)
      return NextResponse.json(
        {
          success: true,
          session,
        },
        { status: 201 }
      )
    } else if (action === 'complete') {
      const { sessionId, finalScore } = body
      const completed = trainingSystem.completeTraining(sessionId, finalScore)
      return NextResponse.json(
        {
          success: true,
          session: completed,
          rewards: completed.rewards,
        },
        { status: 200 }
      )
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const playerId = request.nextUrl.searchParams.get('playerId')

    if (!playerId) {
      return NextResponse.json({ error: 'Missing playerId parameter' }, { status: 400 })
    }

    const stats = trainingSystem.getPlayerStats(playerId)
    const sessions = trainingSystem.getPlayerSessions(playerId)
    const achievements = trainingSystem.getPlayerAchievements(playerId)

    return NextResponse.json(
      {
        playerId,
        stats,
        recentSessions: sessions.slice(-10),
        achievements,
      },
      { status: 200 }
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
