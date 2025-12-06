'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'The social infrastructure for modern teams.',
  subheadline:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Subtle dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen py-20 lg:py-32">
          {/* Content */}
          <div
            className={`max-w-3xl mx-auto text-center transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.1]">
              <span data-editable="headline">{config.headline}</span>
            </h1>

            <p
              className={`mt-6 sm:mt-8 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed transition-all duration-700 delay-100 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* CTA Buttons */}
            <div
              className={`mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 transition-all duration-700 delay-200 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <Button
                onClick={() => navigate(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-foreground text-background hover:bg-foreground/90 px-6 py-2.5 text-sm font-medium rounded-md transition-colors w-full sm:w-auto"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate(config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground px-6 py-2.5 text-sm font-medium rounded-md transition-colors w-full sm:w-auto"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Floating UI Visualization */}
          <div
            className={`mt-16 sm:mt-20 lg:mt-24 w-full max-w-4xl mx-auto transition-all duration-1000 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-muted/20 via-accent/10 to-muted/20 rounded-2xl blur-2xl opacity-60" />

              {/* Main card */}
              <div className="relative bg-card border border-border rounded-xl p-4 sm:p-6 shadow-sm">
                {/* Window controls */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-muted" />
                  <div className="w-3 h-3 rounded-full bg-muted" />
                  <div className="w-3 h-3 rounded-full bg-muted" />
                  <div className="ml-4 flex-1 h-6 bg-muted/50 rounded-md max-w-xs" />
                </div>

                {/* Composer mockup */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted/60 rounded w-24" />
                      <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                        <div className="h-3 bg-muted/50 rounded w-full" />
                        <div className="h-3 bg-muted/50 rounded w-4/5" />
                        <div className="h-3 bg-muted/50 rounded w-3/5" />
                      </div>
                    </div>
                  </div>

                  {/* Platform indicators */}
                  <div className="flex items-center gap-2 pt-2">
                    <div className="px-3 py-1.5 bg-muted/40 rounded-md text-xs text-muted-foreground font-medium">
                      Twitter
                    </div>
                    <div className="px-3 py-1.5 bg-muted/40 rounded-md text-xs text-muted-foreground font-medium">
                      LinkedIn
                    </div>
                    <div className="px-3 py-1.5 bg-muted/40 rounded-md text-xs text-muted-foreground font-medium">
                      Instagram
                    </div>
                    <div className="ml-auto px-4 py-1.5 bg-foreground text-background rounded-md text-xs font-medium">
                      Schedule
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
