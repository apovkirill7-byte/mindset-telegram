import { Content } from '@/types';
import { create } from 'zustand';

interface PlayerState {
  currentContent: Content | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  playbackSpeed: number;
  isMinimized: boolean;
  favorites: string[];
  
  setCurrentContent: (content: Content) => void;
  togglePlay: () => void;
  setProgress: (progress: number) => void;
  setVolume: (volume: number) => void;
  setPlaybackSpeed: (speed: number) => void;
  toggleMinimized: () => void;
  toggleFavorite: (contentId: string) => void;
  skipForward: () => void;
  skipBackward: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentContent: null,
  isPlaying: false,
  progress: 0,
  volume: 80,
  playbackSpeed: 1,
  isMinimized: false,
  favorites: ['1', '2', '5'],
  
  setCurrentContent: (content) => set({ currentContent: content, isPlaying: true, progress: 0 }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setProgress: (progress) => set({ progress }),
  setVolume: (volume) => set({ volume }),
  setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
  toggleMinimized: () => set((state) => ({ isMinimized: !state.isMinimized })),
  toggleFavorite: (contentId) => set((state) => ({
    favorites: state.favorites.includes(contentId)
      ? state.favorites.filter(id => id !== contentId)
      : [...state.favorites, contentId]
  })),
  skipForward: () => set((state) => ({ progress: Math.min(state.progress + 15, 100) })),
  skipBackward: () => set((state) => ({ progress: Math.max(state.progress - 15, 0) })),
}));
