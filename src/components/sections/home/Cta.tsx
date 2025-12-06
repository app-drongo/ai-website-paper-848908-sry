'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  label: 'Ready to start?',
  headline: 'Reclaim your time.',
  description:
    'Join thousands of teams who have automated their social publishing workflow with Paper.',
  primaryButtonText: 'Start for free',
  primaryButtonHref: '/signup',
  secondaryButtonText: 'Talk to sales',
  secondaryButtonHref: '/contact',
  features: ['No credit card required', '14-day free trial', 'Cancel anytime'],
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryButtonHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryButtonHref);
  };

  return (
    <section
      id="cta"
      className="relative bg-foreground text-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Label */}
          <span
            className="inline-block text-xs font-medium uppercase tracking-[0.05em] text-background/60 mb-6"
            data-editable="label"
          >
            {config.label}
          </span>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            <span data-editable="headline">{config.headline}</span>
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-background/70 leading-relaxed mb-10 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="primaryButtonHref"
              data-href={config.primaryButtonHref}
              className="bg-background text-foreground hover:bg-background/90 rounded-md px-8 py-6 text-base font-medium transition-all duration-300 group"
            >
              <span data-editable="primaryButtonText">{config.primaryButtonText}</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryButtonHref"
              data-href={config.secondaryButtonHref}
              className="border-background/20 text-background hover:bg-background/10 hover:border-background/40 rounded-md px-8 py-6 text-base font-medium transition-all duration-300"
            >
              <span data-editable="secondaryButtonText">{config.secondaryButtonText}</span>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-background/50">
                <svg
                  className="h-4 w-4 text-background/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-background/20 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
