'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_LOGOS = {
  label: 'Trusted by',
  logos: [
    { name: 'Vercel', id: 'vercel' },
    { name: 'Linear', id: 'linear' },
    { name: 'Notion', id: 'notion' },
    { name: 'Figma', id: 'figma' },
    { name: 'Stripe', id: 'stripe' },
    { name: 'Slack', id: 'slack' },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

// Minimal monochrome logo SVGs
const LogoSVG = ({ id }: { id: string }) => {
  const logos: Record<string, JSX.Element> = {
    vercel: (
      <svg viewBox="0 0 76 65" fill="currentColor" className="h-6 w-auto">
        <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
      </svg>
    ),
    linear: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="h-6 w-auto">
        <path d="M1.22541 61.5228c-.2225-.9485.90748-1.5459 1.59638-.857L39.3342 97.1782c.6889.6889.0915 1.8189-.857 1.5765C20.0515 94.4522 5.54779 79.9485 1.22541 61.5228ZM.00189135 46.8891c-.01764375.2833.08887215.5599.28957765.7606L52.3503 99.7085c.2007.2007.4773.3072.7606.2896 2.3692-.1476 4.6938-.46 6.9624-.9259.7645-.157 1.0301-1.0963.4782-1.6481L2.57595 39.4485c-.55186-.5765-1.49117-.2863-1.64812.4782-.46593 2.2686-.77832 4.5932-.92593135 6.9624ZM4.21093 29.7054c-.16649.3738-.08169.8106.20765 1.1l64.77602 64.776c.2894.2893.7262.3741 1.1.2076 1.7864-.7952 3.5147-1.6837 5.1788-2.6606.5765-.3384.6006-1.1617.0523-1.5308L5.74167 24.5765c-.36909-.2438-1.19249-.0242-1.53078.5765-.97693 1.6641-1.86538 3.3924-2.66063 5.1788-.00001 0 .66067-.6494 0 0ZM12.6587 18.074c-.3701-.3701-.393-.9637-.0443-1.3541C21.7795 6.45931 35.1114 0 49.9519 0 77.5927 0 100 22.4073 100 50.0481c0 14.8405-6.4593 28.1724-16.7199 37.3376-.3903.3487-.984.3258-1.3542-.0443L12.6587 18.074Z" />
      </svg>
    ),
    notion: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="h-6 w-auto">
        <path d="M6.017 4.313l55.333 -4.087c6.797 -0.583 8.543 -0.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277 -1.553 6.807 -6.99 7.193L24.467 99.967c-4.08 0.193 -6.023 -0.39 -8.16 -3.113L3.3 79.94c-2.333 -3.113 -3.3 -5.443 -3.3 -8.167V11.113c0 -3.497 1.553 -6.413 6.017 -6.8z" />
        <path
          fill="var(--background, #fff)"
          d="M61.35 0.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723 0.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257 -3.89c5.433 -0.387 6.99 -2.917 6.99 -7.193V20.64c0 -2.21 -0.873 -2.847 -3.443 -4.733L74.167 3.143c-4.273 -3.107 -6.02 -3.5 -12.817 -2.917zM25.92 19.523c-5.247 0.353 -6.437 0.433 -9.417 -1.99L8.927 11.507c-0.77 -0.78 -0.383 -1.753 1.557 -1.947l53.193 -3.887c4.467 -0.39 6.793 1.167 8.54 2.527l9.123 6.61c0.39 0.197 1.36 1.36 0.193 1.36l-54.933 3.307 -0.68 0.047zM19.803 88.3V30.367c0 -2.53 0.777 -3.697 3.103 -3.893L86 22.78c2.14 -0.193 3.107 1.167 3.107 3.693v57.547c0 2.53 -0.39 4.67 -3.883 4.863l-60.377 3.5c-3.493 0.193 -5.043 -0.97 -5.043 -4.083zm59.6 -54.827c0.387 1.75 0 3.5 -1.75 3.7l-2.91 0.577v42.773c-2.527 1.36 -4.853 2.137 -6.797 2.137 -3.107 0 -3.883 -0.973 -6.21 -3.887l-19.03 -29.94v28.967l6.02 1.363s0 3.5 -4.857 3.5l-13.39 0.777c-0.39 -0.78 0 -2.723 1.357 -3.11l3.497 -0.97v-38.3L30.48 40.667c-0.39 -1.75 0.58 -4.277 3.3 -4.473l14.367 -0.967 19.8 30.327v-26.83l-5.047 -0.58c-0.39 -2.143 1.163 -3.7 3.103 -3.89l13.4 -0.78z"
        />
      </svg>
    ),
    figma: (
      <svg viewBox="0 0 38 57" fill="currentColor" className="h-6 w-auto">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" />
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" />
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" />
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" />
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" />
      </svg>
    ),
    stripe: (
      <svg viewBox="0 0 60 25" fill="currentColor" className="h-5 w-auto">
        <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.02 1.04-.06 1.48zm-6.3-5.63c-1.03 0-1.87.73-2.1 2.4h4.19c-.11-1.57-.75-2.4-2.09-2.4zM36.95 0l4.07-.67v19.47h-4.07V0zm-4.92 5.57v13.23h-4.07V5.57h4.07zm0-5.57L27.96 0v3.36l4.07-.67V0zm-8.24 5.57v13.23h-4.07v-1.3c-.9 1.03-2.16 1.6-3.8 1.6-3.3 0-5.72-2.82-5.72-6.9 0-4.13 2.45-6.95 5.82-6.95 1.54 0 2.7.52 3.55 1.37l.15-1.05h4.07zm-4.07 7.15c0-2.14-1.03-3.36-2.56-3.36-1.53 0-2.64 1.26-2.64 3.4 0 2.18 1.08 3.43 2.6 3.43 1.53 0 2.6-1.22 2.6-3.47zM6.24 5.57H2.13v13.23h4.11v-6.5c0-2.04 1.24-2.79 2.46-2.79.56 0 1.12.11 1.68.3V5.73a4.79 4.79 0 0 0-1.57-.26c-1.08 0-2.04.52-2.57 1.37V5.57z" />
      </svg>
    ),
    slack: (
      <svg viewBox="0 0 54 54" fill="currentColor" className="h-6 w-auto">
        <path d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386" />
        <path d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387" />
        <path d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386" />
        <path d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.25m14.336-.001v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.249a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387" />
      </svg>
    ),
  };
  return logos[id] || null;
};

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };
  const [isHovered, setIsHovered] = useState<number | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="logos"
      className="bg-background py-16 sm:py-20 border-y border-border overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-10">
          <span data-editable="label">{config.label}</span>
        </p>
      </div>

      {/* Marquee Container */}
      <div
        ref={marqueeRef}
        className="relative flex overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        {/* Double the logos for seamless loop */}
        {[0, 1].map(setIndex => (
          <div
            key={setIndex}
            className="flex shrink-0 animate-marquee items-center gap-16 sm:gap-20 lg:gap-24 px-8"
            style={{ animationDuration: '40s' }}
          >
            {config.logos.map((logo, idx) => (
              <div
                key={`${setIndex}-${idx}`}
                className="flex items-center justify-center transition-opacity duration-300"
                style={{
                  opacity:
                    isHovered === null || isHovered === idx ? (isHovered === idx ? 1 : 0.4) : 0.4,
                }}
                onMouseEnter={() => setIsHovered(idx)}
                onMouseLeave={() => setIsHovered(null)}
                data-editable={`logos[${idx}]`}
                aria-label={logo.name}
              >
                <LogoSVG id={logo.id} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Keyframes for marquee */}
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </section>
  );
}
