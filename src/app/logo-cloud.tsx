
'use client';
import Image from 'next/image';
import Marquee from '@/components/ui/marquee';

const logos = [
  { src: 'https://iili.io/KeLxIpf.png', alt: 'React' },
  { src: 'https://iili.io/KeLxo2n.png', alt: 'Firebase' },
  { src: 'https://iili.io/KeLxRQ2.png', alt: 'TypeScript' },
  { src: 'https://iili.io/KeLx7BS.png', alt: 'Tailwind CSS' },
  { src: 'https://iili.io/KeLxuI4.png', alt: 'Python' },
  { src: 'https://iili.io/KeLxAhl.png', alt: 'Supabase' },
];

export default function LogoCloud() {
  return (
    <div className="relative w-full max-w-5xl mx-auto py-12">
      <p className="text-sm text-center text-muted-foreground mb-4">
        Trusted by the world's best teams
      </p>
      <div className="relative flex w-full overflow-hidden">
        <Marquee pauseOnHover className="[--duration:60s] [--gap:4rem]">
          {logos.map((logo, index) => (
            <div key={index} className="w-28 h-16 flex flex-col items-center justify-center gap-2">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={32}
                height={32}
                className="object-contain filter grayscale hover:filter-none transition-all duration-300"
              />
              <span className="text-xs text-muted-foreground font-medium">{logo.alt}</span>
            </div>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background to-transparent"></div>
      </div>
    </div>
  );
}
