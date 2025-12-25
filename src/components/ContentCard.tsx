import { motion } from 'framer-motion';
import { Play, Heart } from 'lucide-react';
import { Content } from '@/types';
import { usePlayerStore } from '@/store/playerStore';
import { cn } from '@/lib/utils';

interface ContentCardProps {
  content: Content;
  index: number;
}

export function ContentCard({ content, index }: ContentCardProps) {
  const { setCurrentContent, favorites, toggleFavorite } = usePlayerStore();
  const isFavorite = favorites.includes(content.id);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="flex-shrink-0 w-40 group"
    >
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setCurrentContent(content)}
        className="relative w-full aspect-square rounded-xl overflow-hidden mb-3"
      >
        <img
          src={content.thumbnailUrl}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors" />
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="p-3 bg-primary rounded-full glow-primary">
            <Play className="size-5 text-primary-foreground fill-current" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-md text-xs font-medium">
          {content.duration}
        </div>

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(content.id);
          }}
          className="absolute top-2 right-2 p-1.5 bg-background/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className={cn("size-4", isFavorite ? "text-primary fill-primary" : "text-foreground")} />
        </button>
      </motion.button>

      <h4 className="font-semibold text-sm text-foreground line-clamp-2 mb-1">
        {content.title}
      </h4>
      <p className="text-xs text-muted-foreground truncate">
        {content.speaker}
      </p>
    </motion.div>
  );
}
