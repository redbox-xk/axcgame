// BATTLE ENGINE - Combat Mechanics and Duel System
import { Character, characterSystem } from './character-system'
import { tokenEngine } from './token-engine'

export interface CombatLog {
  turn: number
  actor: string
  action: string
  damage?: number
  healed?: number
  timestamp: number
}

export interface BattleState {
  matchId: string
  team1Characters: Map<string, BattleCharacter>
  team2Characters: Map<string, BattleCharacter>
  currentTurn: number
  combatLog: CombatLog[]
  winner?: number
  battleDuration: number
}

export interface BattleCharacter {
  characterId: string
  originalStats: any
  currentHp: number
  currentMana: number
  statusEffects: string[]
  usedAbilities: Map<string, number> // ability id -> cooldown remaining
}

export class BattleEngine {
  private battles: Map<string, BattleState> = new Map()
  private battleIdCounter = 0

  public initiateBattle(matchId: string, team1CharIds: string[], team2CharIds: string[]): BattleState {
    const battleId = `battle-${++this.battleIdCounter}`
    const team1Chars = new Map<string, BattleCharacter>()
    const team2Chars = new Map<string, BattleCharacter>()

    team1CharIds.forEach((id) => {
      const char = characterSystem.getCharacter(id)
      if (char) {
        team1Chars.set(id, this.createBattleCharacter(char))
      }
    })

    team2CharIds.forEach((id) => {
      const char = characterSystem.getCharacter(id)
      if (char) {
        team2Chars.set(id, this.createBattleCharacter(char))
      }
    })

    const battle: BattleState = {
      matchId,
      team1Characters: team1Chars,
      team2Characters: team2Chars,
      currentTurn: 0,
      combatLog: [],
      battleDuration: 0,
    }

    this.battles.set(battleId, battle)
    return battle
  }

  private createBattleCharacter(char: Character): BattleCharacter {
    return {
      characterId: char.id,
      originalStats: { ...char.stats },
      currentHp: char.stats.hp * 10,
      currentMana: 100,
      statusEffects: [],
      usedAbilities: new Map(),
    }
  }

  public executeAction(
    battleId: string,
    actorCharId: string,
    targetCharId: string,
    abilityId: string,
  ): boolean {
    const battle = this.battles.get(battleId)
    if (!battle) return false

    const actor = this.getCharacterInBattle(battle, actorCharId)
    const target = this.getCharacterInBattle(battle, targetCharId)

    if (!actor || !target) return false

    const character = characterSystem.getCharacter(actorCharId)
    if (!character) return false

    const ability = character.abilities.find((a) => a.id === abilityId)
    if (!ability) return false

    // Check cooldown
    const cooldownRemaining = actor.usedAbilities.get(abilityId) || 0
    if (cooldownRemaining > 0) return false

    // Apply damage/heal
    let damage = 0
    switch (ability.type) {
      case 'damage':
        damage = ability.power + Math.random() * 10
        target.currentHp -= damage
        break
      case 'heal':
        target.currentHp += ability.power
        break
      case 'buff':
        actor.statusEffects.push(ability.name)
        break
      case 'debuff':
        target.statusEffects.push(ability.name)
        break
    }

    // Set cooldown
    actor.usedAbilities.set(abilityId, ability.cooldown)

    // Log action
    battle.combatLog.push({
      turn: battle.currentTurn,
      actor: actorCharId,
      action: ability.name,
      damage,
      timestamp: Date.now(),
    })

    battle.currentTurn++
    this.processCooldowns(battle)

    // Check win condition
    this.checkBattleEnd(battleId)

    return true
  }

  private processCooldowns(battle: BattleState): void {
    battle.team1Characters.forEach((char) => {
      char.usedAbilities.forEach((cooldown, abilityId) => {
        char.usedAbilities.set(abilityId, Math.max(0, cooldown - 1))
      })
    })

    battle.team2Characters.forEach((char) => {
      char.usedAbilities.forEach((cooldown, abilityId) => {
        char.usedAbilities.set(abilityId, Math.max(0, cooldown - 1))
      })
    })
  }

  private checkBattleEnd(battleId: string): void {
    const battle = this.battles.get(battleId)
    if (!battle) return

    const team1Alive = Array.from(battle.team1Characters.values()).some((c) => c.currentHp > 0)
    const team2Alive = Array.from(battle.team2Characters.values()).some((c) => c.currentHp > 0)

    if (!team1Alive && team2Alive) {
      this.endBattle(battleId, 2)
    } else if (team1Alive && !team2Alive) {
      this.endBattle(battleId, 1)
    }
  }

  private endBattle(battleId: string, winnerTeam: number): void {
    const battle = this.battles.get(battleId)
    if (!battle) return

    battle.winner = winnerTeam
    battle.battleDuration = Date.now() - (battle.currentTurn * 1000)

    // Distribute rewards
    const winners = winnerTeam === 1 ? battle.team1Characters : battle.team2Characters
    const losers = winnerTeam === 1 ? battle.team2Characters : battle.team1Characters

    winners.forEach((char) => {
      characterSystem.recordWin(char.characterId)
      // Reward AXC
      const owner = characterSystem.getCharacter(char.characterId)?.ownerAddress
      if (owner) {
        tokenEngine.transferToken('system', owner, 100) // 100 AXC reward
      }
    })

    losers.forEach((char) => {
      characterSystem.recordLoss(char.characterId)
      // Consolation AXC
      const owner = characterSystem.getCharacter(char.characterId)?.ownerAddress
      if (owner) {
        tokenEngine.transferToken('system', owner, 10) // 10 AXC consolation
      }
    })
  }

  private getCharacterInBattle(battle: BattleState, charId: string): BattleCharacter | undefined {
    return battle.team1Characters.get(charId) || battle.team2Characters.get(charId)
  }

  public getBattle(battleId: string): BattleState | undefined {
    return this.battles.get(battleId)
  }

  public getBattleStatus(battleId: string): { status: string; winner?: number } {
    const battle = this.battles.get(battleId)
    if (!battle) return { status: 'not-found' }

    if (battle.winner !== undefined) {
      return { status: 'completed', winner: battle.winner }
    }

    return { status: 'in-progress' }
  }

  public getWinRate(characterId: string): { wins: number; losses: number; rate: number } {
    const char = characterSystem.getCharacter(characterId)
    if (!char) return { wins: 0, losses: 0, rate: 0 }

    const rate = char.wins + char.losses === 0 ? 0 : (char.wins / (char.wins + char.losses)) * 100

    return {
      wins: char.wins,
      losses: char.losses,
      rate,
    }
  }
}

export const battleEngine = new BattleEngine()
