import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Post {
  id: string;
  author: {
    name: string;
    avatarUrl: string;
    badge?: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
}

const initialPosts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Максим Волков',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      badge: 'Легенда',
    },
    content: 'День 90 без вредных привычек 💪 Никогда не думал, что дойду до этой отметки. Главное — не сдаваться в первые недели. Вы справитесь!',
    timestamp: '2 часа назад',
    likes: 156,
    comments: 23,
    isLiked: false,
  },
  {
    id: '2',
    author: {
      name: 'Анна Петрова',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      badge: 'Воин',
    },
    content: 'Утренняя медитация меняет всё. Начала практиковать месяц назад, и теперь не представляю утро без неё. Кто ещё медитирует по утрам? 🧘‍♀️',
    timestamp: '4 часа назад',
    likes: 89,
    comments: 15,
    isLiked: true,
  },
  {
    id: '3',
    author: {
      name: 'Дмитрий Козлов',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
    content: 'Прочитал "Атомные привычки" — теперь понимаю, почему мелкие изменения так важны. Рекомендую всем, кто хочет изменить жизнь!',
    timestamp: '6 часов назад',
    likes: 234,
    comments: 45,
    isLiked: false,
  },
  {
    id: '4',
    author: {
      name: 'Елена Смирнова',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      badge: 'Боец',
    },
    content: 'Сегодня пробежала свои первые 5 км! Ещё месяц назад задыхалась на 500 метрах. Дисциплина > мотивация 🏃‍♀️',
    timestamp: '8 часов назад',
    likes: 312,
    comments: 67,
    isLiked: true,
  },
  {
    id: '5',
    author: {
      name: 'Артём Новиков',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
    content: 'Совет дня: отключите уведомления на телефоне. Прошла неделя — продуктивность выросла в разы. Попробуйте! 📵',
    timestamp: '12 часов назад',
    likes: 178,
    comments: 29,
    isLiked: false,
  },
];

export function CommunityTab() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const toggleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50 p-4">
        <h1 className="text-2xl font-bold text-foreground">Комьюнити</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Делитесь прогрессом и вдохновляйте других
        </p>
      </header>

      <main className="p-4 space-y-4 max-w-lg mx-auto">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl border border-border overflow-hidden"
          >
            {/* Post Header */}
            <div className="p-4 flex items-center gap-3">
              <img
                src={post.author.avatarUrl}
                alt={post.author.name}
                className="size-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground">{post.author.name}</h4>
                  {post.author.badge && (
                    <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full">
                      {post.author.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{post.timestamp}</p>
              </div>
              <Button variant="ghost" size="icon-sm">
                <MoreHorizontal className="size-5" />
              </Button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-4">
              <p className="text-foreground leading-relaxed">{post.content}</p>
            </div>

            {/* Post Actions */}
            <div className="px-4 py-3 border-t border-border flex items-center gap-6">
              <motion.button
                onClick={() => toggleLike(post.id)}
                className={cn(
                  "flex items-center gap-2 transition-colors",
                  post.isLiked ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                whileTap={{ scale: 0.9 }}
              >
                <Heart
                  className={cn("size-5", post.isLiked && "fill-primary")}
                />
                <span className="text-sm font-medium">{post.likes}</span>
              </motion.button>

              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <MessageCircle className="size-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>

              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors ml-auto">
                <Share2 className="size-5" />
              </button>
            </div>
          </motion.article>
        ))}
      </main>
    </div>
  );
}
