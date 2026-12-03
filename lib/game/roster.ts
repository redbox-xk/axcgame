export type CharacterRole =
  | 'Tank / Defender'
  | 'Damage / Warrior'
  | 'Assassin'
  | 'Mage / Control'
  | 'Bruiser'
  | 'Ranged DPS'
  | 'Burst Mage'
  | 'Trickster'
  | 'Hybrid Warrior'
  | 'Support / Healer';

export interface Character {
  id: string;
  name: string;
  title: string;
  role: CharacterRole;
}

export const ROSTER: readonly Character[] = [
  { id: 'aureon', name: 'AUREON', title: 'The Eternal Guardian', role: 'Tank / Defender' },
  { id: 'ignara', name: 'IGNARA', title: 'The Flame Empress', role: 'Damage / Warrior' },
  { id: 'vexara', name: 'VEXARA', title: 'The Silent Phantom', role: 'Assassin' },
  { id: 'cryon', name: 'CRYON', title: 'The Frozen Sovereign', role: 'Mage / Control' },
  { id: 'thorvak', name: 'THORVAK', title: 'The Worldbreaker', role: 'Bruiser' },
  { id: 'sylara', name: 'SYLARA', title: 'The Wild Huntress', role: 'Ranged DPS' },
  { id: 'zeraph', name: 'ZERAPH', title: 'The Storm Architect', role: 'Burst Mage' },
  { id: 'nyxara', name: 'NYXARA', title: 'The Dreamweaver', role: 'Trickster' },
  { id: 'draevon', name: 'DRAEVON', title: 'The Dragon King', role: 'Hybrid Warrior' },
  { id: 'elyndra', name: 'ELYNDRA', title: 'The Lightbringer', role: 'Support / Healer' },
];
