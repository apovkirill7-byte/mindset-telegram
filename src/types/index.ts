export interface Content {
  id: string;
  title: string;
  speaker: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  mediaUrl: string;
  type: 'audio' | 'video';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  imageUrl: string;
  contentCount: number;
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  streakCount: number;
  totalMinutes: number;
  mindsetPoints: number;
  favoritesList: string[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export interface DailyQuote {
  id: string;
  quote: string;
  author: string;
  date: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatarUrl: string;
  mindsetPoints: number;
  rank: number;
}
