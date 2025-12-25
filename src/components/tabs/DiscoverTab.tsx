import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CategoryCard } from '@/components/CategoryCard';
import { ContentCard } from '@/components/ContentCard';
import { mockCategories, mockContent } from '@/data/mockData';

const speakers = [
  'David Goggins',
  'Kobe Bryant',
  'Jocko Willink',
  'Tony Robbins',
  'Eric Thomas',
  'Gary Vaynerchuk',
];

export function DiscoverTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredContent = mockContent.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.speaker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50 p-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Поиск</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Искать спикеров, темы..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearching(true)}
            className="w-full pl-12 pr-12 py-3 bg-secondary rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setIsSearching(false);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              <X className="size-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </header>

      <main className="p-4 space-y-8 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {searchQuery ? (
            <motion.section
              key="search-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h3 className="text-lg font-bold text-foreground mb-4">
                Результаты по запросу "{searchQuery}"
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {filteredContent.map((content, index) => (
                  <ContentCard key={content.id} content={content} index={index} />
                ))}
              </div>
              {filteredContent.length === 0 && (
                <p className="text-muted-foreground text-center py-8">
                  Ничего не найдено
                </p>
              )}
            </motion.section>
          ) : (
            <motion.div
              key="browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Popular Speakers */}
              <section>
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Популярные спикеры
                </h3>
                <div className="flex flex-wrap gap-2">
                  {speakers.map((speaker) => (
                    <Button
                      key={speaker}
                      variant="outline"
                      size="sm"
                      onClick={() => setSearchQuery(speaker)}
                      className="rounded-full"
                    >
                      {speaker}
                    </Button>
                  ))}
                </div>
              </section>

              {/* All Categories */}
              <section>
                <h3 className="text-lg font-bold text-foreground mb-4">
                  По категориям
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {mockCategories.map((category, index) => (
                    <CategoryCard key={category.id} category={category} index={index} />
                  ))}
                </div>
              </section>

              {/* New Releases */}
              <section>
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Новинки
                </h3>
                <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
                  {mockContent.map((content, index) => (
                    <ContentCard key={content.id} content={content} index={index} />
                  ))}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
