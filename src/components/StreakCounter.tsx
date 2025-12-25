import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

interface StreakCounterProps {
  count: number;
}

export function StreakCounter({ count }: StreakCounterProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut"
        }}
        className="relative"
      >
        <Flame className="size-5 text-primary fill-primary" />
        <div className="absolute inset-0 animate-pulse-glow rounded-full" />
      </motion.div>
      <span className="font-bold text-foreground">{count}</span>
      <span className="text-sm text-muted-foreground">day streak</span>
    </motion.div>
  );
}
