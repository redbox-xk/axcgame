import { NextRequest, NextResponse } from 'next/server'
import { AurexiaUniverse, blockchain, characterSystem, lobbyEngine, battleEngine, securityEngine, performanceEngine, tokenEngine } from '@/lib/blockchain/ecosystem'

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  return forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()
  const clientId = getClientIP(request)

  // Rate limiting check
  if (!securityEngine.checkRateLimit(clientId)) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
  }

  try {
    const body = await request.json()
    const { action, ...params } = body

    let result: any

    switch (action) {
      case 'initialize':
        result = AurexiaUniverse.initialize()
        break

      case 'get-status':
        result = AurexiaUniverse.getEcosystemStatus()
        break

      case 'create-wallet':
        result = blockchain.generateWallet()
        break

      case 'mint-character':
        const char = characterSystem.mintCharacter(
          params.ownerAddress,
          params.name,
          params.rarity,
          params.image
        )
        result = char
        break

      case 'get-character':
        result = characterSystem.getCharacter(params.characterId)
        break

      case 'join-queue':
        lobbyEngine.joinQueue(params.player, params.type)
        result = { success: true, queueSize: lobbyEngine.getQueueSize(params.type) }
        break

      case 'get-active-matches':
        result = lobbyEngine.getActiveMatches()
        break

      case 'execute-battle-action':
        result = battleEngine.executeAction(
          params.battleId,
          params.actorCharId,
          params.targetCharId,
          params.abilityId
        )
        break

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
    }

    // Measure query performance
    performanceEngine.measureQuery(action, startTime)

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    securityEngine.audit(clientId, 'api-error', 'flagged', String(error))
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('query') || 'status'

  switch (query) {
    case 'status':
      return NextResponse.json(AurexiaUniverse.getEcosystemStatus())

    case 'security':
      return NextResponse.json({
        score: securityEngine.get99_99SecurityScore(),
        auditLogSize: securityEngine.getAuditLog().length,
      })

    case 'performance':
      return NextResponse.json(performanceEngine.getSystemMetrics())

    case 'tokens':
      return NextResponse.json(tokenEngine.getMetrics())

    default:
      return NextResponse.json({ error: 'Unknown query' }, { status: 400 })
  }
}
