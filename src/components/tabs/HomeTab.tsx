import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/HeroSection';
import { CategoryCard } from '@/components/CategoryCard';
import { ContentCard } from '@/components/ContentCard';
import { DailyQuote } from '@/components/DailyQuote';
import { StreakCounter } from '@/components/StreakCounter';
import { HabitTracker } from '@/components/HabitTracker';
import { PlaylistSection } from '@/components/PlaylistSection';
import { mockCategories, mockContent, mockFeaturedContent, mockUser, mockDailyQuote } from '@/data/mockData';

export function HomeTab() {
  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between p-4 max-w-lg mx-auto">
          <div>
            <p className="text-xs text-muted-foreground">Доброе утро</p>
            <h2 className="text-lg font-bold text-foreground">Воин</h2>
          </div>
          <div className="flex items-center gap-2">
            <StreakCounter count={mockUser.streakCount} />
            <Button variant="icon" size="icon">
              <Bell className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-8 max-w-lg mx-auto">
        {/* Hero Section */}
        <HeroSection content={mockFeaturedContent} />

        {/* Daily Quote */}
        <DailyQuote quote={mockDailyQuote} />

        {/* Habit Tracker */}
        <HabitTracker />

        {/* Playlists */}
        <PlaylistSection />

        {/* Categories */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground">Категории</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {mockCategories.slice(0, 4).map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </section>

        {/* Trending */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground">В тренде</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
            {mockContent.map((content, index) => (
              <ContentCard key={content.id} content={content} index={index} />
            ))}
          </div>
        </section>

        {/* Continue Listening */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground">Продолжить</h3>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
            {mockContent.slice(0, 3).map((content, index) => (
              <ContentCard key={content.id} content={content} index={index} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
