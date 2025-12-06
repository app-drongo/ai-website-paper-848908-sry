'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Users, Calendar, Globe } from 'lucide-react';

const DEFAULT_STATS = {
  label: 'Trusted by teams worldwide',
  stats: [
    {
      value: '12M+',
      label: 'Posts scheduled',
      description: 'Across all platforms',
    },
    {
      value: '50K+',
      label: 'Active teams',
      description: 'Using Paper daily',
    },
    {
      value: '12',
      label: 'Platforms',
      description: 'Connected seamlessly',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  const icons = [Calendar, Users, Globe];

  return (
    <section id="stats" className="bg-muted/30 text-foreground py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <div className="text-center mb-12 sm:mb-16">
          <span
            data-editable="label"
            className="text-xs font-medium uppercase tracking-[0.05em] text-muted-foreground"
          >
            {config.label}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 lg:gap-12 max-w-4xl mx-auto">
          {config.stats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border border-border/50 shadow-none hover:border-border transition-colors duration-300"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="p-2.5 rounded-lg bg-muted">
                      <Icon
                        className="h-5 w-5 text-muted-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Value */}
                  <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground mb-2">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </p>

                  {/* Label */}
                  <p className="text-sm font-medium text-foreground mb-1">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </p>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground">
                    <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Decorative Border */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <div className="h-px w-24 bg-border" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
