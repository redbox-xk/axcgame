// MATCHMAKING LOBBY ENGINE - Live Player Coordination
import { Character } from './character-system'

export type MatchType = '1v1' | '3v3'
export type MatchStatus = 'waiting' | 'full' | 'in-progress' | 'completed'

export interface Player {
  address: string
  characterId: string
  joinedAt: number
  status: 'searching' | 'ready' | 'in-match'
}

export interface Match {
  id: string
  type: MatchType
  status: MatchStatus
  team1: Player[]
  team2: Player[]
  createdAt: number
  startedAt?: number
  endedAt?: number
  winner?: number // 1 or 2
}

export class LobbyEngine {
  private players: Map<string, Player> = new Map()
  private matches: Map<string, Match> = new Map()
  private matchQueue1v1: Player[] = []
  private matchQueue3v3: Player[] = []
  private matchIdCounter = 0

  public joinQueue(player: Player, type: MatchType): void {
    this.players.set(player.address, player)

    if (type === '1v1') {
      this.matchQueue1v1.push(player)
      if (this.matchQueue1v1.length >= 2) {
        this.createMatch1v1()
      }
    } else if (type === '3v3') {
      this.matchQueue3v3.push(player)
      if (this.matchQueue3v3.length >= 6) {
        this.createMatch3v3()
      }
    }
  }

  private createMatch1v1(): void {
    if (this.matchQueue1v1.length < 2) return

    const player1 = this.matchQueue1v1.shift()!
    const player2 = this.matchQueue1v1.shift()!

    const match: Match = {
      id: `match-${++this.matchIdCounter}`,
      type: '1v1',
      status: 'full',
      team1: [player1],
      team2: [player2],
      createdAt: Date.now(),
    }

    this.matches.set(match.id, match)
    this.startMatch(match.id)
  }

  private createMatch3v3(): void {
    if (this.matchQueue3v3.length < 6) return

    const team1: Player[] = []
    const team2: Player[] = []

    for (let i = 0; i < 3; i++) {
      team1.push(this.matchQueue3v3.shift()!)
    }
    for (let i = 0; i < 3; i++) {
      team2.push(this.matchQueue3v3.shift()!)
    }

    const match: Match = {
      id: `match-${++this.matchIdCounter}`,
      type: '3v3',
      status: 'full',
      team1,
      team2,
      createdAt: Date.now(),
    }

    this.matches.set(match.id, match)
    this.startMatch(match.id)
  }

  private startMatch(matchId: string): void {
    const match = this.matches.get(matchId)
    if (!match) return

    match.status = 'in-progress'
    match.startedAt = Date.now()

    // Update player statuses
    const allPlayers = [...match.team1, ...match.team2]
    allPlayers.forEach((p) => {
      const player = this.players.get(p.address)
      if (player) {
        player.status = 'in-match'
      }
    })
  }

  public requestDuel(challenger: Player, opponent: Player, type: MatchType = '1v1'): Match {
    const match: Match = {
      id: `duel-${++this.matchIdCounter}`,
      type,
      status: 'waiting',
      team1: [challenger],
      team2: [opponent],
      createdAt: Date.now(),
    }

    this.matches.set(match.id, match)
    return match
  }

  public acceptDuel(matchId: string): boolean {
    const match = this.matches.get(matchId)
    if (!match) return false
    if (match.status !== 'waiting') return false

    match.status = 'full'
    this.startMatch(matchId)
    return true
  }

  public declineDuel(matchId: string): void {
    const match = this.matches.get(matchId)
    if (!match) return

    this.matches.delete(matchId)
  }

  public finishMatch(matchId: string, winnerTeam: number): void {
    const match = this.matches.get(matchId)
    if (!match) return

    match.status = 'completed'
    match.endedAt = Date.now()
    match.winner = winnerTeam

    const winners = winnerTeam === 1 ? match.team1 : match.team2
    const losers = winnerTeam === 1 ? match.team2 : match.team1

    // Update player statuses and rewards
    winners.forEach((p) => {
      const player = this.players.get(p.address)
      if (player) player.status = 'ready'
    })

    losers.forEach((p) => {
      const player = this.players.get(p.address)
      if (player) player.status = 'ready'
    })
  }

  public leaveQueue(playerAddress: string): void {
    const playerIndex1v1 = this.matchQueue1v1.findIndex((p) => p.address === playerAddress)
    if (playerIndex1v1 !== -1) {
      this.matchQueue1v1.splice(playerIndex1v1, 1)
    }

    const playerIndex3v3 = this.matchQueue3v3.findIndex((p) => p.address === playerAddress)
    if (playerIndex3v3 !== -1) {
      this.matchQueue3v3.splice(playerIndex3v3, 1)
    }

    const player = this.players.get(playerAddress)
    if (player) {
      player.status = 'searching'
    }
  }

  public getQueueSize(type: MatchType): number {
    return type === '1v1' ? this.matchQueue1v1.length : this.matchQueue3v3.length
  }

  public getActiveMatches(): Match[] {
    return Array.from(this.matches.values()).filter((m) => m.status === 'in-progress')
  }

  public getMatch(id: string): Match | undefined {
    return this.matches.get(id)
  }

  public getPlayerMatches(playerAddress: string): Match[] {
    return Array.from(this.matches.values()).filter(
      (m) =>
        m.team1.some((p) => p.address === playerAddress) ||
        m.team2.some((p) => p.address === playerAddress),
    )
  }
}

export const lobbyEngine = new LobbyEngine()
