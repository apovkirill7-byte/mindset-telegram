import { motion } from 'framer-motion';
import { Play, Music, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  trackCount: number;
  duration: string;
  gradient: string;
}

const playlists: Playlist[] = [
  {
    id: '1',
    name: 'Грязная работа',
    description: 'Для жёстких тренировок',
    coverUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=80',
    trackCount: 45,
    duration: '2ч 34мин',
    gradient: 'from-red-600 to-orange-500',
  },
  {
    id: '2',
    name: 'Фокус',
    description: 'Глубокая концентрация',
    coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&q=80',
    trackCount: 32,
    duration: '1ч 45мин',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    id: '3',
    name: 'Утренний ритуал',
    description: 'Зарядись энергией',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
    trackCount: 28,
    duration: '1ч 20мин',
    gradient: 'from-amber-500 to-yellow-400',
  },
  {
    id: '4',
    name: 'Ночной грайнд',
    description: 'Работа допоздна',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    trackCount: 38,
    duration: '2ч 10мин',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    id: '5',
    name: 'Воин',
    description: 'Мотивация для победы',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    trackCount: 50,
    duration: '3ч 15мин',
    gradient: 'from-primary to-amber-500',
  },
];

export function PlaylistSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music className="size-5 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Плейлисты</h3>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          Все
        </Button>
      </div>

      {/* Featured Playlist */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl aspect-[2/1] group cursor-pointer"
      >
        <img
          src={playlists[4].coverUrl}
          alt={playlists[4].name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${playlists[4].gradient} opacity-60`} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
            Рекомендуем
          </span>
          <h4 className="text-2xl font-bold text-foreground mb-1">{playlists[4].name}</h4>
          <p className="text-sm text-muted-foreground mb-4">{playlists[4].description}</p>
          <div className="flex items-center gap-3">
            <Button variant="hero" size="default" className="gap-2">
              <Play className="size-4 fill-current" />
              Слушать
            </Button>
            <Button variant="glass" size="icon">
              <Shuffle className="size-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Playlist Grid */}
      <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2">
        {playlists.slice(0, 4).map((playlist, index) => (
          <motion.div
            key={playlist.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0 w-36 group cursor-pointer"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
              <img
                src={playlist.coverUrl}
                alt={playlist.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${playlist.gradient} opacity-40 group-hover:opacity-60 transition-opacity`} />
              
              {/* Play overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-3 bg-primary rounded-full glow-primary">
                  <Play className="size-5 text-primary-foreground fill-current" />
                </div>
              </div>

              {/* Track count */}
              <div className="absolute bottom-2 left-2 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-md text-xs font-medium">
                {playlist.trackCount} треков
              </div>
            </div>

            <h4 className="font-semibold text-sm text-foreground line-clamp-1 mb-0.5">
              {playlist.name}
            </h4>
            <p className="text-xs text-muted-foreground">
              {playlist.duration}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
