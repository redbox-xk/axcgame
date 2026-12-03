// Intelligent Matchmaking Algorithm - Elo + Playstyle Analysis

export interface PlayerProfile {
  id: string
  elo: number
  winRate: number
  playstyle: 'aggressive' | 'defensive' | 'balanced'
  charClass: string
  level: number
  totalGames: number
  lastSeen: number
  isOnline: boolean
  queueTime?: number
}

export interface MatchPair {
  player1: PlayerProfile
  player2: PlayerProfile
  compatibility: number
  estimatedDuration: number
}

export interface Team {
  players: PlayerProfile[]
  averageElo: number
  totalPower: number
}

export class MatchmakingEngine {
  private players: Map<string, PlayerProfile> = new Map()
  private queue1v1: PlayerProfile[] = []
  private queue3v3: PlayerProfile[] = []
  private activeMatches: Map<string, MatchPair | Team[]> = new Map()

  // Mathematical constants for matchmaking
  private readonly ELO_K_FACTOR = 32
  private readonly MAX_ELO_DIFF = 200
  private readonly COMPATIBILITY_THRESHOLD = 0.6
  private readonly MAX_WAIT_TIME = 60000 // 60 seconds

  registerPlayer(player: PlayerProfile): void {
    this.players.set(player.id, {
      ...player,
      queueTime: Date.now(),
    })
  }

  joinQueue1v1(playerId: string): void {
    const player = this.players.get(playerId)
    if (!player) throw new Error('Player not found')

    player.isOnline = true
    player.queueTime = Date.now()

    this.queue1v1.push(player)
    this.attemptMatch1v1()
  }

  joinQueue3v3(playerId: string): void {
    const player = this.players.get(playerId)
    if (!player) throw new Error('Player not found')

    player.isOnline = true
    player.queueTime = Date.now()

    this.queue3v3.push(player)
    this.attemptMatch3v3()
  }

  private attemptMatch1v1(): void {
    while (this.queue1v1.length >= 2) {
      const player1 = this.queue1v1[0]

      // Find best match using algorithm
      let bestMatch = -1
      let bestScore = 0

      for (let i = 1; i < this.queue1v1.length; i++) {
        const score = this.calculateCompatibility(player1, this.queue1v1[i])
        if (score > bestScore) {
          bestScore = score
          bestMatch = i
        }
      }

      if (bestScore >= this.COMPATIBILITY_THRESHOLD) {
        const player2 = this.queue1v1[bestMatch]

        const match: MatchPair = {
          player1,
          player2,
          compatibility: bestScore,
          estimatedDuration: this.estimateDuration(player1, player2),
        }

        this.activeMatches.set(`1v1_${Date.now()}`, match)
        this.queue1v1.splice(bestMatch, 1)
        this.queue1v1.splice(0, 1)
      } else {
        break
      }
    }
  }

  private attemptMatch3v3(): void {
    while (this.queue3v3.length >= 6) {
      const team1Players = this.queue3v3.slice(0, 3)
      const team2Players = this.queue3v3.slice(3, 6)

      const team1: Team = {
        players: team1Players,
        averageElo: this.calculateAverageElo(team1Players),
        totalPower: this.calculateTeamPower(team1Players),
      }

      const team2: Team = {
        players: team2Players,
        averageElo: this.calculateAverageElo(team2Players),
        totalPower: this.calculateTeamPower(team2Players),
      }

      const balanceFactor = Math.abs(team1.averageElo - team2.averageElo)

      if (balanceFactor < 50) {
        this.activeMatches.set(`3v3_${Date.now()}`, [team1, team2])
        this.queue3v3.splice(0, 6)
      } else {
        break
      }
    }
  }

  private calculateCompatibility(p1: PlayerProfile, p2: PlayerProfile): number {
    const eloDiff = Math.abs(p1.elo - p2.elo)
    const eloScore = 1 - Math.min(eloDiff, this.MAX_ELO_DIFF) / this.MAX_ELO_DIFF

    const winRateDiff = Math.abs(p1.winRate - p2.winRate)
    const winRateScore = 1 - winRateDiff

    const playstyleComplement =
      (p1.playstyle === 'aggressive' && p2.playstyle === 'defensive') ||
      (p1.playstyle === 'defensive' && p2.playstyle === 'aggressive')
        ? 1.0
        : p1.playstyle === p2.playstyle
          ? 0.7
          : 0.85

    const waitPenalty = Math.min(
      ((Date.now() - (p1.queueTime || Date.now())) / this.MAX_WAIT_TIME) * 0.2,
      0.2
    )

    return eloScore * 0.3 + winRateScore * 0.2 + playstyleComplement * 0.4 + (0.1 - waitPenalty)
  }

  private calculateAverageElo(players: PlayerProfile[]): number {
    return players.reduce((sum, p) => sum + p.elo, 0) / players.length
  }

  private calculateTeamPower(players: PlayerProfile[]): number {
    return players.reduce((sum, p) => sum + p.elo * (p.winRate / 100), 0)
  }

  private estimateDuration(p1: PlayerProfile, p2: PlayerProfile): number {
    const eloDiff = Math.abs(p1.elo - p2.elo)
    const baseTime = 600 // 10 minutes

    if (eloDiff > 300) return baseTime * 0.8 // Quick match if very unbalanced
    if (eloDiff < 50) return baseTime * 1.2 // Longer match if balanced

    return baseTime
  }

  updatePlayerStats(playerId: string, won: boolean, eloDelta: number = 0): void {
    const player = this.players.get(playerId)
    if (!player) return

    player.totalGames++
    player.elo += eloDelta
    player.winRate = (player.winRate * (player.totalGames - 1) + (won ? 1 : 0)) / player.totalGames

    this.players.set(playerId, player)
  }

  getPlayerProfile(playerId: string): PlayerProfile | null {
    return this.players.get(playerId) || null
  }

  getOnlineCount(): number {
    return Array.from(this.players.values()).filter((p) => p.isOnline).length
  }

  getQueueStats(): { queue1v1: number; queue3v3: number } {
    return {
      queue1v1: this.queue1v1.length,
      queue3v3: this.queue3v3.length,
    }
  }

  playerLogout(playerId: string): void {
    const player = this.players.get(playerId)
    if (player) {
      player.isOnline = false
      player.lastSeen = Date.now()
      this.players.set(playerId, player)

      this.queue1v1 = this.queue1v1.filter((p) => p.id !== playerId)
      this.queue3v3 = this.queue3v3.filter((p) => p.id !== playerId)
    }
  }
}

export const matchmakingEngine = new MatchmakingEngine()
