import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, Check, Crown, Zap, Download, 
  ListChecks, BarChart3, Sparkles 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PaywallScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

const plans = [
  {
    id: 'monthly',
    name: 'Месяц',
    price: '399₽',
    period: '/месяц',
    isPopular: false,
  },
  {
    id: 'yearly',
    name: 'Год',
    price: '2990₽',
    period: '/год',
    isPopular: true,
    savings: 'Выгодно — экономия 1798₽',
  },
];

const features = [
  {
    icon: ListChecks,
    title: 'Эксклюзивные чек-листы',
    description: 'Доступ ко всем премиум чек-листам и рутинам',
  },
  {
    icon: BarChart3,
    title: 'Неограниченные метрики',
    description: 'Создавайте сколько угодно личных метрик',
  },
  {
    icon: Download,
    title: 'Офлайн-режим',
    description: 'Слушайте контент без интернета',
  },
  {
    icon: Zap,
    title: 'Без рекламы',
    description: 'Никаких прерываний и отвлечений',
  },
];

export function PaywallScreen({ isOpen, onClose }: PaywallScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background to-background" />
      
      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 flex justify-end">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="size-6" />
          </Button>
        </header>

        {/* Content */}
        <main className="flex-1 px-6 pb-8 max-w-lg mx-auto w-full">
          {/* Hero */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="inline-flex items-center justify-center size-20 bg-primary/20 rounded-full mb-4"
            >
              <Crown className="size-10 text-primary" />
            </motion.div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Перейди на Premium
            </h1>
            <p className="text-muted-foreground">
              Разблокируй полный потенциал для своего развития
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-3 mb-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border"
                >
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Plans */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 gap-3 mb-6"
          >
            {plans.map((plan) => (
              <motion.button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "relative p-4 rounded-2xl border-2 transition-all text-left",
                  selectedPlan === plan.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                )}
                whileTap={{ scale: 0.98 }}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center gap-1">
                    <Sparkles className="size-3" />
                    Популярный
                  </span>
                )}
                <p className="font-semibold text-foreground mb-1">{plan.name}</p>
                <p className="text-2xl font-bold text-foreground">
                  {plan.price}
                  <span className="text-sm font-normal text-muted-foreground">
                    {plan.period}
                  </span>
                </p>
                {plan.savings && (
                  <p className="text-xs text-primary mt-2 font-medium">
                    {plan.savings}
                  </p>
                )}
                
                {/* Selection indicator */}
                <div
                  className={cn(
                    "absolute top-4 right-4 size-5 rounded-full border-2 flex items-center justify-center transition-colors",
                    selectedPlan === plan.id
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  )}
                >
                  {selectedPlan === plan.id && (
                    <Check className="size-3 text-primary-foreground" />
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button variant="hero" size="lg" className="w-full text-lg h-14">
              Начать Premium
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              Отмена подписки в любой момент. Без обязательств.
            </p>
          </motion.div>
        </main>
      </div>
    </motion.div>
  );
}
