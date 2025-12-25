import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, CheckCircle2, Circle, BookOpen, ListChecks, 
  BarChart3, Flame, Trophy, TrendingUp, X, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Checklist {
  id: string;
  title: string;
  items: { id: string; text: string; completed: boolean }[];
}

interface CustomMetric {
  id: string;
  name: string;
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
}

interface Book {
  id: string;
  title: string;
  author: string;
  summary: string;
  coverUrl: string;
  category: string;
}

const initialChecklists: Checklist[] = [
  {
    id: '1',
    title: 'Утренняя рутина',
    items: [
      { id: '1', text: 'Холодный душ', completed: true },
      { id: '2', text: 'Медитация 10 мин', completed: true },
      { id: '3', text: 'Зарядка', completed: false },
      { id: '4', text: 'Здоровый завтрак', completed: false },
    ],
  },
  {
    id: '2',
    title: 'Вечерняя рутина',
    items: [
      { id: '1', text: 'Планирование на завтра', completed: false },
      { id: '2', text: 'Чтение 30 мин', completed: false },
      { id: '3', text: 'Без экранов за час до сна', completed: false },
    ],
  },
];

const books: Book[] = [
  {
    id: '1',
    title: 'Атомные привычки',
    author: 'Джеймс Клир',
    summary: 'Маленькие изменения, которые приводят к удивительным результатам.',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=300&fit=crop',
    category: 'Продуктивность',
  },
  {
    id: '2',
    title: 'Не навреди себе',
    author: 'Дэвид Гоггинс',
    summary: 'История о преодолении себя и достижении невозможного.',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=300&fit=crop',
    category: 'Мотивация',
  },
  {
    id: '3',
    title: '12 правил жизни',
    author: 'Джордан Питерсон',
    summary: 'Противоядие от хаоса. Практическая философия для современного человека.',
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=300&fit=crop',
    category: 'Философия',
  },
  {
    id: '4',
    title: 'Думай медленно, решай быстро',
    author: 'Даниэль Канеман',
    summary: 'О двух системах мышления и ловушках разума.',
    coverUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=200&h=300&fit=crop',
    category: 'Психология',
  },
];

export function HubTab() {
  const [checklists, setChecklists] = useState<Checklist[]>(initialChecklists);
  const [metrics, setMetrics] = useState<CustomMetric[]>([
    { id: '1', name: 'Медитация', currentStreak: 7, longestStreak: 14, todayCompleted: true },
    { id: '2', name: 'Чтение', currentStreak: 3, longestStreak: 21, todayCompleted: false },
  ]);
  const [showAddMetric, setShowAddMetric] = useState(false);
  const [newMetricName, setNewMetricName] = useState('');
  const [activeSection, setActiveSection] = useState<'checklists' | 'library' | 'metrics'>('checklists');

  const toggleChecklistItem = (checklistId: string, itemId: string) => {
    setChecklists(prev =>
      prev.map(checklist =>
        checklist.id === checklistId
          ? {
              ...checklist,
              items: checklist.items.map(item =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : checklist
      )
    );
  };

  const toggleMetricToday = (metricId: string) => {
    setMetrics(prev =>
      prev.map(metric =>
        metric.id === metricId
          ? {
              ...metric,
              todayCompleted: !metric.todayCompleted,
              currentStreak: !metric.todayCompleted ? metric.currentStreak + 1 : metric.currentStreak - 1,
            }
          : metric
      )
    );
  };

  const addMetric = () => {
    if (newMetricName.trim()) {
      setMetrics(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          name: newMetricName.trim(),
          currentStreak: 0,
          longestStreak: 0,
          todayCompleted: false,
        },
      ]);
      setNewMetricName('');
      setShowAddMetric(false);
    }
  };

  const sections = [
    { id: 'checklists', label: 'Чек-листы', icon: ListChecks },
    { id: 'library', label: 'Библиотека', icon: BookOpen },
    { id: 'metrics', label: 'Мои метрики', icon: BarChart3 },
  ] as const;

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50 p-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Хаб развития</h1>
        
        {/* Section Tabs */}
        <div className="flex gap-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Button
                key={section.id}
                variant={activeSection === section.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveSection(section.id)}
                className="gap-2"
              >
                <Icon className="size-4" />
                {section.label}
              </Button>
            );
          })}
        </div>
      </header>

      <main className="p-4 space-y-6 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {/* Checklists Section */}
          {activeSection === 'checklists' && (
            <motion.div
              key="checklists"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {checklists.map((checklist, index) => (
                <motion.div
                  key={checklist.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-2xl border border-border overflow-hidden"
                >
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-bold text-foreground">{checklist.title}</h3>
                    <span className="text-xs text-muted-foreground">
                      {checklist.items.filter(i => i.completed).length}/{checklist.items.length}
                    </span>
                  </div>
                  <div className="divide-y divide-border">
                    {checklist.items.map((item) => (
                      <motion.button
                        key={item.id}
                        onClick={() => toggleChecklistItem(checklist.id, item.id)}
                        className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors"
                        whileTap={{ scale: 0.98 }}
                      >
                        {item.completed ? (
                          <CheckCircle2 className="size-5 text-primary flex-shrink-0" />
                        ) : (
                          <Circle className="size-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <span
                          className={cn(
                            "text-left transition-all",
                            item.completed && "line-through text-muted-foreground"
                          )}
                        >
                          {item.text}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Library Section */}
          {activeSection === 'library' && (
            <motion.div
              key="library"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <p className="text-muted-foreground text-sm">
                Подборка книг для саморазвития с краткими саммари
              </p>
              
              <div className="grid gap-4">
                {books.map((book, index) => (
                  <motion.div
                    key={book.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-2xl border border-border p-4 flex gap-4"
                  >
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="w-20 h-28 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-primary font-medium">{book.category}</span>
                      <h4 className="font-bold text-foreground mt-1">{book.title}</h4>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                        {book.summary}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Metrics Section */}
          {activeSection === 'metrics' && (
            <motion.div
              key="metrics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground text-sm">
                  Отслеживайте свои ежедневные привычки
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddMetric(true)}
                  className="gap-1"
                >
                  <Plus className="size-4" />
                  Добавить
                </Button>
              </div>

              {/* Add Metric Modal */}
              <AnimatePresence>
                {showAddMetric && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-card rounded-2xl border border-border p-4"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <input
                        type="text"
                        placeholder="Название метрики..."
                        value={newMetricName}
                        onChange={(e) => setNewMetricName(e.target.value)}
                        className="flex-1 bg-secondary rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        autoFocus
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={addMetric} className="gap-1">
                        <Check className="size-4" />
                        Создать
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setShowAddMetric(false);
                          setNewMetricName('');
                        }}
                        className="gap-1"
                      >
                        <X className="size-4" />
                        Отмена
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Metrics List */}
              <div className="space-y-3">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={metric.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-2xl border border-border p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-foreground">{metric.name}</h4>
                      <Button
                        variant={metric.todayCompleted ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => toggleMetricToday(metric.id)}
                        className="gap-1"
                      >
                        {metric.todayCompleted ? (
                          <>
                            <CheckCircle2 className="size-4" />
                            Выполнено
                          </>
                        ) : (
                          <>
                            <Circle className="size-4" />
                            Отметить
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-secondary/50 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Flame className="size-4 text-primary" />
                          <span className="text-xs text-muted-foreground">Текущий</span>
                        </div>
                        <p className="text-xl font-bold text-foreground">
                          {metric.currentStreak} <span className="text-sm font-normal">дней</span>
                        </p>
                      </div>
                      <div className="bg-secondary/50 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Trophy className="size-4 text-primary" />
                          <span className="text-xs text-muted-foreground">Рекорд</span>
                        </div>
                        <p className="text-xl font-bold text-foreground">
                          {metric.longestStreak} <span className="text-sm font-normal">дней</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
