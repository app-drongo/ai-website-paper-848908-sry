'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_INTEGRATIONS = {
  label: 'Integrations',
  title: 'The Universal API for Content.',
  description:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  platforms: [
    { name: 'X', icon: '𝕏' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'Instagram', icon: '📷' },
    { name: 'TikTok', icon: '♪' },
    { name: 'YouTube', icon: '▶' },
    { name: 'Threads', icon: '@' },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="relative bg-background py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left: Copy */}
          <div className="space-y-6">
            <span
              className="inline-block text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground"
              data-editable="label"
            >
              {config.label}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* Right: Integration Mesh */}
          <div className="relative flex items-center justify-center min-h-[400px]">
            {/* Center Paper logo */}
            <div
              className={`
                relative z-10 w-16 h-16 sm:w-20 sm:h-20 
                bg-foreground text-background 
                rounded-xl flex items-center justify-center
                font-semibold text-2xl sm:text-3xl
                transition-all duration-700 ease-out
                ${isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}
              `}
            >
              P{/* Pulse ring */}
              <div className="absolute inset-0 rounded-xl bg-foreground/20 animate-ping" />
            </div>

            {/* Platform nodes in a circle */}
            {config.platforms.map((platform, idx) => {
              const angle = (idx * 360) / config.platforms.length - 90;
              const radius = 140;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <div
                  key={platform.name}
                  className={`
                    absolute w-12 h-12 sm:w-14 sm:h-14
                    bg-card border border-border
                    rounded-xl flex items-center justify-center
                    text-foreground font-medium text-sm
                    transition-all ease-out
                    hover:border-foreground/30 hover:scale-110
                    ${isVisible ? 'opacity-100' : 'opacity-0'}
                  `}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    transitionDelay: `${idx * 100 + 200}ms`,
                    transitionDuration: '600ms',
                  }}
                  data-editable={`platforms[${idx}].name`}
                  title={platform.name}
                >
                  {platform.icon}

                  {/* Connection line to center */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{
                      transform: `translate(${-x + 24}px, ${-y + 24}px)`,
                    }}
                  >
                    <line
                      x1="50%"
                      y1="50%"
                      x2={x > 0 ? '0%' : '100%'}
                      y2={y > 0 ? '0%' : '100%'}
                      className="stroke-border"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      style={{
                        opacity: isVisible ? 0.5 : 0,
                        transition: `opacity 600ms ease-out ${idx * 100 + 400}ms`,
                      }}
                    />
                  </svg>

                  {/* Pulse dot traveling along line */}
                  <div
                    className={`
                      absolute w-2 h-2 rounded-full bg-primary
                      ${isVisible ? 'animate-pulse' : 'opacity-0'}
                    `}
                    style={{
                      animationDelay: `${idx * 200}ms`,
                      animationDuration: '2s',
                    }}
                  />
                </div>
              );
            })}

            {/* Bezier curves connecting to center */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="-200 -200 400 400"
            >
              {config.platforms.map((platform, idx) => {
                const angle = (idx * 360) / config.platforms.length - 90;
                const radius = 140;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                const cx = x * 0.5;
                const cy = y * 0.5;

                return (
                  <path
                    key={`line-${platform.name}`}
                    d={`M 0 0 Q ${cx} ${cy} ${x} ${y}`}
                    fill="none"
                    className="stroke-border"
                    strokeWidth="1"
                    style={{
                      opacity: isVisible ? 0.3 : 0,
                      transition: `opacity 800ms ease-out ${idx * 100}ms`,
                    }}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
