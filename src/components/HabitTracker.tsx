import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Cigarette, Clock, Plus, X, 
  RotateCcw, Trophy, Flame, Check 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Habit {
  id: string;
  name: string;
  icon: string;
  daysClean: number;
  longestStreak: number;
  startDate: Date;
  color: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Cigarette,
  Clock,
};

const defaultHabits: Habit[] = [
  {
    id: '1',
    name: 'NoFap',
    icon: 'Shield',
    daysClean: 12,
    longestStreak: 30,
    startDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: '2',
    name: 'Без сигарет',
    icon: 'Cigarette',
    daysClean: 45,
    longestStreak: 45,
    startDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
    color: 'from-emerald-500 to-green-600',
  },
  {
    id: '3',
    name: 'Без соцсетей',
    icon: 'Clock',
    daysClean: 7,
    longestStreak: 21,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    color: 'from-blue-500 to-cyan-600',
  },
];

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [showResetModal, setShowResetModal] = useState<string | null>(null);

  const handleReset = (habitId: string) => {
    setHabits(prev => prev.map(h => 
      h.id === habitId 
        ? { ...h, daysClean: 0, startDate: new Date() }
        : h
    ));
    setShowResetModal(null);
  };

  const formatDays = (days: number) => {
    if (days === 0) return 'Начни сейчас';
    if (days === 1) return '1 день';
    if (days < 5) return `${days} дня`;
    return `${days} дней`;
  };

  const getMilestone = (days: number) => {
    if (days >= 90) return { label: 'ЛЕГЕНДА', emoji: '👑' };
    if (days >= 30) return { label: 'ВОИН', emoji: '⚔️' };
    if (days >= 14) return { label: 'БОЕЦ', emoji: '💪' };
    if (days >= 7) return { label: 'НОВИЧОК', emoji: '🌱' };
    return null;
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="size-5 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Трекер привычек</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          + Добавить
        </Button>
      </div>

      <div className="space-y-3">
        {habits.map((habit, index) => {
          const Icon = iconMap[habit.icon] || Shield;
          const milestone = getMilestone(habit.daysClean);

          return (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden rounded-2xl bg-card border border-border"
            >
              {/* Progress bar background */}
              <div 
                className={cn(
                  "absolute inset-0 opacity-20 bg-gradient-to-r",
                  habit.color
                )}
                style={{ width: `${Math.min((habit.daysClean / 90) * 100, 100)}%` }}
              />

              <div className="relative p-4">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className={cn(
                    "size-12 rounded-xl bg-gradient-to-br flex items-center justify-center",
                    habit.color
                  )}>
                    <Icon className="size-6 text-foreground" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-foreground">{habit.name}</h4>
                      {milestone && (
                        <span className="text-xs px-2 py-0.5 bg-primary/20 text-primary rounded-full font-semibold">
                          {milestone.emoji} {milestone.label}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-muted-foreground">
                        <Flame className="size-4 inline mr-1 text-primary" />
                        {formatDays(habit.daysClean)}
                      </span>
                      <span className="text-muted-foreground">
                        <Trophy className="size-4 inline mr-1 text-amber-500" />
                        Рекорд: {habit.longestStreak}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setShowResetModal(habit.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <RotateCcw className="size-4" />
                    </Button>
                    <Button
                      variant="icon"
                      size="icon-sm"
                      className="bg-primary/20 text-primary"
                    >
                      <Check className="size-4" />
                    </Button>
                  </div>
                </div>

                {/* Progress milestones */}
                <div className="mt-3 flex gap-1">
                  {[7, 14, 30, 90].map((day) => (
                    <div
                      key={day}
                      className={cn(
                        "flex-1 h-1 rounded-full transition-colors",
                        habit.daysClean >= day ? "bg-primary" : "bg-muted"
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Reset Modal */}
              <AnimatePresence>
                {showResetModal === habit.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
                  >
                    <div className="text-center">
                      <p className="text-foreground font-semibold mb-3">
                        Сбросить прогресс?
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Срыв — это часть пути. Начни снова!
                      </p>
                      <div className="flex gap-2 justify-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowResetModal(null)}
                        >
                          Отмена
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleReset(habit.id)}
                        >
                          Сбросить
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
