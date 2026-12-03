// CHARACTER LIFECYCLE SYSTEM - Birth, Growth, Evolution
import { tokenEngine } from './token-engine'

export type CharacterAge = 'baby' | 'young' | 'adult' | 'legendary'

export interface CharacterStats {
  hp: number
  attack: number
  defense: number
  speed: number
  intelligence: number
  wisdom: number
}

export interface CharacterAbility {
  id: string
  name: string
  description: string
  type: 'damage' | 'heal' | 'buff' | 'debuff'
  power: number
  cooldown: number
  unlockedAt: CharacterAge
}

export interface Character {
  id: string
  name: string
  ownerAddress: string
  mintedAt: number
  age: CharacterAge
  ageInDays: number
  xp: number
  level: number
  price: number
  stats: CharacterStats
  abilities: CharacterAbility[]
  image: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  wins: number
  losses: number
}

export class CharacterSystem {
  private characters: Map<string, Character> = new Map()
  private idCounter = 0

  private ageThresholds = {
    baby: 0,
    young: 7,
    adult: 30,
    legendary: 90,
  }

  private baseAbilities: Record<CharacterAge, CharacterAbility[]> = {
    baby: [
      {
        id: 'bite',
        name: 'Bite',
        description: 'Small bite attack',
        type: 'damage',
        power: 10,
        cooldown: 2,
        unlockedAt: 'baby',
      },
    ],
    young: [
      {
        id: 'slash',
        name: 'Slash',
        description: 'Swift slash attack',
        type: 'damage',
        power: 25,
        cooldown: 3,
        unlockedAt: 'young',
      },
      {
        id: 'dodge',
        name: 'Dodge',
        description: 'Evade incoming attack',
        type: 'buff',
        power: 15,
        cooldown: 4,
        unlockedAt: 'young',
      },
    ],
    adult: [
      {
        id: 'power-strike',
        name: 'Power Strike',
        description: 'Devastating attack',
        type: 'damage',
        power: 50,
        cooldown: 5,
        unlockedAt: 'adult',
      },
      {
        id: 'shield',
        name: 'Shield',
        description: 'Protective barrier',
        type: 'buff',
        power: 30,
        cooldown: 6,
        unlockedAt: 'adult',
      },
      {
        id: 'heal',
        name: 'Heal',
        description: 'Restore health',
        type: 'heal',
        power: 40,
        cooldown: 8,
        unlockedAt: 'adult',
      },
    ],
    legendary: [
      {
        id: 'ultimate',
        name: 'Ultimate',
        description: 'Supreme power attack',
        type: 'damage',
        power: 100,
        cooldown: 10,
        unlockedAt: 'legendary',
      },
      {
        id: 'transcendence',
        name: 'Transcendence',
        description: 'Unlock full potential',
        type: 'buff',
        power: 75,
        cooldown: 15,
        unlockedAt: 'legendary',
      },
    ],
  }

  public mintCharacter(
    ownerAddress: string,
    name: string,
    rarity: string,
    image: string,
  ): Character {
    const rarityPrices = {
      common: 100,
      rare: 500,
      epic: 2000,
      legendary: 10000,
    }

    const character: Character = {
      id: `char-${++this.idCounter}`,
      name,
      ownerAddress,
      mintedAt: Date.now(),
      age: 'baby',
      ageInDays: 0,
      xp: 0,
      level: 1,
      price: rarityPrices[rarity as keyof typeof rarityPrices] || 100,
      stats: {
        hp: 50,
        attack: 10,
        defense: 5,
        speed: 15,
        intelligence: 8,
        wisdom: 10,
      },
      abilities: [...this.baseAbilities.baby],
      image,
      rarity: rarity as any,
      wins: 0,
      losses: 0,
    }

    this.characters.set(character.id, character)

    // Mint AXC reward
    tokenEngine.mintToken(ownerAddress, character.price * 0.1, `Character mint: ${name}`)

    return character
  }

  public updateCharacterAge(characterId: string): void {
    const char = this.characters.get(characterId)
    if (!char) return

    const daysSinceMint = Math.floor((Date.now() - char.mintedAt) / (1000 * 60 * 60 * 24))
    char.ageInDays = daysSinceMint

    // Determine new age bracket
    let newAge: CharacterAge = 'baby'
    if (daysSinceMint >= this.ageThresholds.legendary) newAge = 'legendary'
    else if (daysSinceMint >= this.ageThresholds.adult) newAge = 'adult'
    else if (daysSinceMint >= this.ageThresholds.young) newAge = 'young'

    if (newAge !== char.age) {
      char.age = newAge
      this.unlockNewAbilities(characterId)
      this.booststats(characterId, 0.15) // 15% stat boost per age bracket
    }
  }

  private unlockNewAbilities(characterId: string): void {
    const char = this.characters.get(characterId)
    if (!char) return

    const newAbilities = this.baseAbilities[char.age]
    newAbilities.forEach((ability) => {
      if (!char.abilities.find((a) => a.id === ability.id)) {
        char.abilities.push(ability)
      }
    })
  }

  private booststats(characterId: string, multiplier: number): void {
    const char = this.characters.get(characterId)
    if (!char) return

    char.stats.hp *= 1 + multiplier
    char.stats.attack *= 1 + multiplier
    char.stats.defense *= 1 + multiplier
    char.stats.speed *= 1 + multiplier
  }

  public addXP(characterId: string, xp: number): void {
    const char = this.characters.get(characterId)
    if (!char) return

    char.xp += xp
    const xpThreshold = char.level * 1000
    if (char.xp >= xpThreshold) {
      char.level++
      char.xp = 0
      this.booststats(characterId, 0.1)
    }
  }

  public recordWin(characterId: string): void {
    const char = this.characters.get(characterId)
    if (char) {
      char.wins++
      this.addXP(characterId, 50)
    }
  }

  public recordLoss(characterId: string): void {
    const char = this.characters.get(characterId)
    if (char) {
      char.losses++
      this.addXP(characterId, 10)
    }
  }

  public getCharacter(id: string): Character | undefined {
    this.updateCharacterAge(id)
    return this.characters.get(id)
  }

  public getUserCharacters(ownerAddress: string): Character[] {
    return Array.from(this.characters.values()).filter((c) => c.ownerAddress === ownerAddress)
  }

  public getWinRate(characterId: string): number {
    const char = this.characters.get(characterId)
    if (!char || char.wins + char.losses === 0) return 0
    return (char.wins / (char.wins + char.losses)) * 100
  }
}

export const characterSystem = new CharacterSystem()
