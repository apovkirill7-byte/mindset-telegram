import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, ChevronRight, Flame, Clock, Trophy, 
  Headphones, Sunrise, Heart, Bell, LogOut, Crown,
  Send, Instagram
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaywallScreen } from '@/components/PaywallScreen';
import { mockUser } from '@/data/mockData';

export function ProfileTab() {
  const [showPaywall, setShowPaywall] = useState(false);

  const stats = [
    { icon: Flame, label: 'Дней подряд', value: mockUser.streakCount },
    { icon: Clock, label: 'Минут', value: mockUser.totalMinutes },
    { icon: Trophy, label: 'Очки', value: mockUser.mindsetPoints },
  ];

  const menuItems = [
    { icon: Heart, label: 'Избранное', count: mockUser.favoritesList.length },
    { icon: Clock, label: 'История прослушивания' },
    { icon: Bell, label: 'Напоминания' },
    { icon: Settings, label: 'Настройки' },
  ];

  const achievements = [
    { id: '1', name: 'Первый шаг', icon: 'Flame' },
    { id: '2', name: 'Ранняя пташка', icon: 'Sunrise' },
    { id: '3', name: 'Меломан', icon: 'Headphones' },
  ];

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-primary/20 to-background pb-8">
        <div className="p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Профиль</h1>
          <Button variant="icon" size="icon">
            <Settings className="size-5" />
          </Button>
        </div>

        {/* Profile Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-4"
        >
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <img
                src={mockUser.avatarUrl}
                alt={mockUser.name}
                className="size-24 rounded-full object-cover border-4 border-primary/30"
              />
              <div className="absolute -bottom-1 -right-1 p-1.5 bg-primary rounded-full">
                <Flame className="size-4 text-primary-foreground fill-current" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-foreground mb-1">{mockUser.name}</h2>
            <p className="text-sm text-muted-foreground">Участник с 2024</p>
          </div>
        </motion.div>
      </header>

      <main className="p-4 space-y-6 max-w-lg mx-auto -mt-4">
        {/* Premium Banner */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => setShowPaywall(true)}
          className="w-full bg-gradient-to-r from-primary/30 via-primary/20 to-primary/30 rounded-2xl border border-primary/30 p-4 flex items-center gap-4"
          whileTap={{ scale: 0.98 }}
        >
          <div className="p-3 bg-primary/20 rounded-xl">
            <Crown className="size-6 text-primary" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="font-bold text-foreground">Перейти на Premium</h4>
            <p className="text-sm text-muted-foreground">Разблокируй все возможности</p>
          </div>
          <ChevronRight className="size-5 text-primary" />
        </motion.button>

        {/* Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-4 text-center"
              >
                <Icon className="size-5 text-primary mx-auto mb-2" />
                <p className="text-xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-foreground">Достижения</h3>
            <span className="text-xs text-muted-foreground">
              {achievements.length} получено
            </span>
          </div>
          <div className="p-4 flex gap-4 overflow-x-auto hide-scrollbar">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                className="flex flex-col items-center gap-2 min-w-[80px]"
              >
                <div className="size-14 rounded-full bg-primary/20 flex items-center justify-center">
                  {achievement.icon === 'Flame' && <Flame className="size-7 text-primary" />}
                  {achievement.icon === 'Sunrise' && <Sunrise className="size-7 text-primary" />}
                  {achievement.icon === 'Headphones' && <Headphones className="size-7 text-primary" />}
                </div>
                <p className="text-xs text-center text-foreground font-medium">
                  {achievement.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border"
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
              >
                <div className="p-2 bg-secondary rounded-lg">
                  <Icon className="size-5 text-foreground" />
                </div>
                <span className="flex-1 text-left font-medium text-foreground">
                  {item.label}
                </span>
                {item.count !== undefined && (
                  <span className="text-muted-foreground text-sm">{item.count}</span>
                )}
                <ChevronRight className="size-5 text-muted-foreground" />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-4"
        >
          <h3 className="font-bold text-foreground mb-4">Мы в соцсетях</h3>
          <div className="flex gap-3">
            <div className="flex-1 flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
              <Send className="size-5 text-[#0088cc]" />
              <span className="text-sm font-medium text-foreground">Telegram</span>
            </div>
            <div className="flex-1 flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
              <Instagram className="size-5 text-[#E4405F]" />
              <span className="text-sm font-medium text-foreground">Instagram</span>
            </div>
          </div>
        </motion.div>

        {/* Logout */}
        <Button variant="outline" className="w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/10">
          <LogOut className="size-5" />
          Выйти
        </Button>
      </main>

      {/* Paywall Modal */}
      <PaywallScreen isOpen={showPaywall} onClose={() => setShowPaywall(false)} />
    </div>
  );
}
