import { motion } from 'framer-motion';
import { Category } from '@/types';
import { 
  Sunrise, Target, Dumbbell, Briefcase, Brain, Trophy 
} from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  index: number;
  onClick?: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sunrise,
  Target,
  Dumbbell,
  Briefcase,
  Brain,
  Trophy,
};

export function CategoryCard({ category, index, onClick }: CategoryCardProps) {
  const Icon = iconMap[category.icon] || Target;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="relative overflow-hidden rounded-2xl aspect-[4/3] group"
    >
      {/* Background Image */}
      <img
        src={category.imageUrl}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-card" />
      <div className="absolute inset-0 bg-background/30 group-hover:bg-background/20 transition-colors" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1.5 bg-primary/20 rounded-lg backdrop-blur-sm">
            <Icon className="size-4 text-primary" />
          </div>
          <span className="text-xs text-muted-foreground">
            {category.contentCount} sessions
          </span>
        </div>
        <h3 className="font-bold text-foreground text-left text-base">
          {category.name}
        </h3>
      </div>

      {/* Hover Accent */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-primary"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
}
