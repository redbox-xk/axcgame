export interface WalletState {
  address: string | null;
  axcBalance: number;
}

// Blockchain and AXC economy are outside the single-player slice. Keep this as the
// boundary the game reads from so the UI does not need to change when wallets are wired in.
export const DISCONNECTED_WALLET: WalletState = {
  address: null,
  axcBalance: 0,
};
