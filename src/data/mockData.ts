import { Content, Category, User, DailyQuote, LeaderboardUser } from '@/types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Morning Motivation',
    icon: 'Sunrise',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    contentCount: 45,
  },
  {
    id: '2',
    name: 'Discipline',
    icon: 'Target',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    contentCount: 32,
  },
  {
    id: '3',
    name: 'Fitness',
    icon: 'Dumbbell',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    contentCount: 28,
  },
  {
    id: '4',
    name: 'Business',
    icon: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    contentCount: 56,
  },
  {
    id: '5',
    name: 'Mental Health',
    icon: 'Brain',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    contentCount: 41,
  },
  {
    id: '6',
    name: 'Success Stories',
    icon: 'Trophy',
    imageUrl: 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?w=800&q=80',
    contentCount: 23,
  },
];

export const mockContent: Content[] = [
  {
    id: '1',
    title: 'The Mamba Mentality',
    speaker: 'Kobe Bryant',
    category: 'Discipline',
    duration: '12:34',
    thumbnailUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    mediaUrl: '/audio/mamba.mp3',
    type: 'audio',
  },
  {
    id: '2',
    title: 'Stay Hard - No Excuses',
    speaker: 'David Goggins',
    category: 'Discipline',
    duration: '18:22',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    mediaUrl: '/audio/goggins.mp3',
    type: 'audio',
  },
  {
    id: '3',
    title: 'Embrace The Grind',
    speaker: 'Jocko Willink',
    category: 'Morning Motivation',
    duration: '8:15',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    mediaUrl: '/audio/jocko.mp3',
    type: 'audio',
  },
  {
    id: '4',
    title: 'The Power of Now',
    speaker: 'Tony Robbins',
    category: 'Mental Health',
    duration: '15:45',
    thumbnailUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    mediaUrl: '/audio/tony.mp3',
    type: 'audio',
  },
  {
    id: '5',
    title: 'Never Give Up',
    speaker: 'Eric Thomas',
    category: 'Success Stories',
    duration: '22:10',
    thumbnailUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',
    mediaUrl: '/audio/eric.mp3',
    type: 'audio',
  },
  {
    id: '6',
    title: 'Build Your Empire',
    speaker: 'Gary Vaynerchuk',
    category: 'Business',
    duration: '14:30',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    mediaUrl: '/audio/gary.mp3',
    type: 'audio',
  },
];

export const mockFeaturedContent: Content = {
  id: 'featured-1',
  title: 'Wake Up & Dominate Your Day',
  speaker: 'David Goggins',
  category: 'Morning Motivation',
  duration: '25:00',
  thumbnailUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80',
  mediaUrl: '/audio/featured.mp3',
  type: 'video',
};

export const mockUser: User = {
  id: 'user-1',
  name: 'Champion',
  avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  streakCount: 15,
  totalMinutes: 1250,
  mindsetPoints: 4500,
  favoritesList: ['1', '2', '5'],
  achievements: [
    { id: 'ach-1', name: '7-Day Streak', description: 'Listened for 7 consecutive days', icon: 'Flame' },
    { id: 'ach-2', name: 'Early Bird', description: 'Completed 10 morning sessions', icon: 'Sunrise' },
    { id: 'ach-3', name: 'Dedicated Listener', description: 'Listened for 1000+ minutes', icon: 'Headphones' },
  ],
};

export const mockDailyQuote: DailyQuote = {
  id: 'quote-1',
  quote: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
  author: 'Steve Jobs',
  date: new Date().toISOString(),
};

export const mockLeaderboard: LeaderboardUser[] = [
  { id: 'lb-1', name: 'MaxPower', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', mindsetPoints: 12500, rank: 1 },
  { id: 'lb-2', name: 'GrindKing', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', mindsetPoints: 11200, rank: 2 },
  { id: 'lb-3', name: 'IronWill', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', mindsetPoints: 9800, rank: 3 },
  { id: 'lb-4', name: 'Champion', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', mindsetPoints: 4500, rank: 4 },
  { id: 'lb-5', name: 'RiseUp', avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', mindsetPoints: 3200, rank: 5 },
];
