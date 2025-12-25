import { Play, Pause, Heart, SkipForward, SkipBack, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { usePlayerStore } from '@/store/playerStore';
import { cn } from '@/lib/utils';

export function MiniPlayer() {
  const {
    currentContent,
    isPlaying,
    progress,
    isMinimized,
    favorites,
    togglePlay,
    toggleMinimized,
    toggleFavorite,
    skipForward,
    skipBackward,
  } = usePlayerStore();

  if (!currentContent) return null;

  const isFavorite = favorites.includes(currentContent.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-20 left-0 right-0 z-40 px-4"
      >
        <div className="bg-card/95 backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-card max-w-lg mx-auto">
          {/* Progress bar */}
          <div className="h-1 bg-muted">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <div className="p-4">
            <div className="flex items-center gap-4">
              {/* Thumbnail */}
              <motion.div
                className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0"
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={currentContent.thumbnailUrl}
                  alt={currentContent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-background/20" />
              </motion.div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate text-foreground">
                  {currentContent.title}
                </h4>
                <p className="text-xs text-muted-foreground truncate">
                  {currentContent.speaker}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => toggleFavorite(currentContent.id)}
                  className={cn(isFavorite && "text-primary")}
                >
                  <Heart className={cn("size-4", isFavorite && "fill-primary")} />
                </Button>

                <Button variant="ghost" size="icon-sm" onClick={skipBackward}>
                  <SkipBack className="size-4" />
                </Button>

                <Button
                  variant="hero"
                  size="icon"
                  onClick={togglePlay}
                  className="rounded-full"
                >
                  {isPlaying ? (
                    <Pause className="size-5 fill-current" />
                  ) : (
                    <Play className="size-5 fill-current ml-0.5" />
                  )}
                </Button>

                <Button variant="ghost" size="icon-sm" onClick={skipForward}>
                  <SkipForward className="size-4" />
                </Button>

                <Button variant="ghost" size="icon-sm" onClick={toggleMinimized}>
                  {isMinimized ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
