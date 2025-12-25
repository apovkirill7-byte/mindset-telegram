import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Content } from '@/types';
import { usePlayerStore } from '@/store/playerStore';

interface HeroSectionProps {
  content: Content;
}

export function HeroSection({ content }: HeroSectionProps) {
  const setCurrentContent = usePlayerStore((state) => state.setCurrentContent);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden rounded-2xl"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={content.thumbnailUrl}
          alt={content.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary/20 text-primary rounded-full mb-3">
            Рекомендация дня
          </span>
          <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-2 max-w-md">
            {content.title}
          </h1>
          <p className="text-muted-foreground text-sm md:text-base mb-4">
            {content.speaker} • {content.duration}
          </p>
          <Button
            variant="hero"
            size="lg"
            onClick={() => setCurrentContent(content)}
            className="gap-3"
          >
            <Play className="size-5 fill-current" />
            Слушать
          </Button>
        </motion.div>
      </div>

      {/* Animated accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-primary"
        initial={{ width: 0 }}
        animate={{ width: "30%" }}
        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
      />
    </motion.section>
  );
}
