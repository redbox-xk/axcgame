// Training System - Accessible to All Players

export interface TrainingSession {
  id: string
  playerId: string
  characterId: string
  startTime: number
  endTime?: number
  duration: number
  difficulty: 'easy' | 'normal' | 'hard' | 'expert'
  enemyLevel: number
  score: number
  completed: boolean
  rewards: {
    experience: number
    axc: number
  }
}

export interface TrainingTarget {
  id: string
  name: string
  level: number
  health: number
  attacks: string[]
  difficulty: 'easy' | 'normal' | 'hard' | 'expert'
}

export interface TrainingAchievement {
  id: string
  name: string
  description: string
  requirement: number
  reward: number
  unlocked: boolean
}

export class TrainingSystem {
  private sessions: Map<string, TrainingSession> = new Map()
  private playerStats: Map<string, any> = new Map()
  private achievements: Map<string, TrainingAchievement> = new Map()

  // Experience multipliers
  private readonly EXP_EASY = 100
  private readonly EXP_NORMAL = 250
  private readonly EXP_HARD = 500
  private readonly EXP_EXPERT = 1000

  // AXC Rewards
  private readonly AXC_EASY = 10
  private readonly AXC_NORMAL = 50
  private readonly AXC_HARD = 150
  private readonly AXC_EXPERT = 500

  constructor() {
    this.initializeAchievements()
    this.initializeTrainingTargets()
  }

  private initializeAchievements(): void {
    const achievements: TrainingAchievement[] = [
      {
        id: 'first_training',
        name: 'First Step',
        description: 'Complete your first training session',
        requirement: 1,
        reward: 100,
        unlocked: false,
      },
      {
        id: 'training_master',
        name: 'Training Master',
        description: 'Complete 100 training sessions',
        requirement: 100,
        reward: 1000,
        unlocked: false,
      },
      {
        id: 'hard_mode_master',
        name: 'Hard Mode Master',
        description: 'Complete 50 hard mode sessions',
        requirement: 50,
        reward: 500,
        unlocked: false,
      },
      {
        id: 'expert_challenge',
        name: 'Expert Challenge',
        description: 'Complete 25 expert mode sessions',
        requirement: 25,
        reward: 1000,
        unlocked: false,
      },
    ]

    achievements.forEach((a) => this.achievements.set(a.id, a))
  }

  private initializeTrainingTargets(): void {
    // Pre-built training targets available to all players
  }

  startTraining(
    playerId: string,
    characterId: string,
    difficulty: 'easy' | 'normal' | 'hard' | 'expert'
  ): TrainingSession {
    const difficultyMap = {
      easy: 1,
      normal: 5,
      hard: 15,
      expert: 30,
    }

    const session: TrainingSession = {
      id: `train_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      playerId,
      characterId,
      startTime: Date.now(),
      duration: 0,
      difficulty,
      enemyLevel: difficultyMap[difficulty],
      score: 0,
      completed: false,
      rewards: {
        experience: 0,
        axc: 0,
      },
    }

    this.sessions.set(session.id, session)
    return session
  }

  completeTraining(sessionId: string, finalScore: number): TrainingSession {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error('Training session not found')

    session.endTime = Date.now()
    session.duration = (session.endTime - session.startTime) / 1000
    session.completed = true
    session.score = finalScore

    // Calculate rewards
    const expMultiplier = {
      easy: this.EXP_EASY,
      normal: this.EXP_NORMAL,
      hard: this.EXP_HARD,
      expert: this.EXP_EXPERT,
    }

    const axcMultiplier = {
      easy: this.AXC_EASY,
      normal: this.AXC_NORMAL,
      hard: this.AXC_HARD,
      expert: this.AXC_EXPERT,
    }

    const scoreMultiplier = Math.min(finalScore / 10000, 2.0)

    session.rewards.experience = Math.floor(expMultiplier[session.difficulty] * scoreMultiplier)
    session.rewards.axc = Math.floor(axcMultiplier[session.difficulty] * scoreMultiplier)

    // Update player stats
    if (!this.playerStats.has(session.playerId)) {
      this.playerStats.set(session.playerId, {
        totalSessions: 0,
        totalExp: 0,
        totalAxc: 0,
        sessionsByDifficulty: { easy: 0, normal: 0, hard: 0, expert: 0 },
      })
    }

    const stats = this.playerStats.get(session.playerId)
    stats.totalSessions++
    stats.totalExp += session.rewards.experience
    stats.totalAxc += session.rewards.axc
    stats.sessionsByDifficulty[session.difficulty]++

    // Check for achievements
    this.checkAchievements(session.playerId, stats)

    this.sessions.set(sessionId, session)
    return session
  }

  private checkAchievements(playerId: string, stats: any): void {
    Array.from(this.achievements.values()).forEach((achievement) => {
      if (achievement.unlocked) return

      if (achievement.id === 'first_training' && stats.totalSessions >= 1) {
        achievement.unlocked = true
      } else if (achievement.id === 'training_master' && stats.totalSessions >= 100) {
        achievement.unlocked = true
      } else if (achievement.id === 'hard_mode_master' && stats.sessionsByDifficulty.hard >= 50) {
        achievement.unlocked = true
      } else if (achievement.id === 'expert_challenge' && stats.sessionsByDifficulty.expert >= 25) {
        achievement.unlocked = true
      }
    })
  }

  getPlayerStats(playerId: string): any {
    return this.playerStats.get(playerId) || null
  }

  getTrainingSession(sessionId: string): TrainingSession | null {
    return this.sessions.get(sessionId) || null
  }

  getPlayerSessions(playerId: string): TrainingSession[] {
    return Array.from(this.sessions.values()).filter((s) => s.playerId === playerId)
  }

  getAchievements(): TrainingAchievement[] {
    return Array.from(this.achievements.values())
  }

  getPlayerAchievements(playerId: string): TrainingAchievement[] {
    return this.getAchievements().filter((a) => a.unlocked)
  }
}

export const trainingSystem = new TrainingSystem()
