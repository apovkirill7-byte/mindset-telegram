import { motion } from 'framer-motion';
import { Quote, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DailyQuote as DailyQuoteType } from '@/types';

interface DailyQuoteProps {
  quote: DailyQuoteType;
}

export function DailyQuote({ quote }: DailyQuoteProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Daily Motivation',
        text: `"${quote.quote}" - ${quote.author}`,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-card to-card border border-primary/20 p-6"
    >
      {/* Background decoration */}
      <div className="absolute top-4 right-4 opacity-10">
        <Quote className="size-24 text-primary" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Quote className="size-4 text-primary" />
          </div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Daily Quote
          </span>
        </div>

        <blockquote className="text-lg font-medium text-foreground mb-4 leading-relaxed">
          "{quote.quote}"
        </blockquote>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            — {quote.author}
          </p>
          <Button
            variant="glass"
            size="sm"
            onClick={handleShare}
            className="gap-2"
          >
            <Share2 className="size-4" />
            Share
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
