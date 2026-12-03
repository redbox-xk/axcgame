export interface MatchPlayer {
  id: string;
  characterId: string;
  team: 'a' | 'b';
}

export interface MatchClient {
  joinMatch(arenaId: string): Promise<{ matchId: string; players: MatchPlayer[] }>;
  sendInput(matchId: string, input: { moveX: number; moveY: number; action: string | null }): void;
  leaveMatch(matchId: string): Promise<void>;
}

// Real 5v5 play needs an authoritative server (Nakama or Colyseus) that cannot run
// inside the Vercel app. This interface marks the seam; the single-player slice does not call it.
export function createMatchClient(): MatchClient {
  throw new Error('Multiplayer server is not connected yet.');
}
