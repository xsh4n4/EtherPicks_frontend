import { create } from 'zustand';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  connect: () => void;
  disconnect: () => void;
}

interface LotteryState {
  prizePool: string;
  playerCount: number;
  nextDraw: string;
  isEntering: boolean;
  setIsEntering: (entering: boolean) => void;
  updateStats: (stats: { prizePool: string; playerCount: number }) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  isConnected: false,
  address: null,
  connect: () => {
    // Simulate wallet connection
    const mockAddress = "0x" + Math.random().toString(36).substring(2, 42);
    set({ isConnected: true, address: mockAddress });
  },
  disconnect: () => set({ isConnected: false, address: null }),
}));

export const useLotteryStore = create<LotteryState>((set) => ({
  prizePool: "12.45 ETH",
  playerCount: 247,
  nextDraw: "2h 34m",
  isEntering: false,
  setIsEntering: (entering) => set({ isEntering: entering }),
  updateStats: (stats) => set(stats),
}));
