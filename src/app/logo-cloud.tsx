
'use client';
import Image from 'next/image';
import Marquee from '@/components/ui/marquee';

const logos = [
  { src: 'https://iili.io/KeLxAhl.png', alt: 'Client logo 1' },
  { src: 'https://iili.io/KeLxuI4.png', alt: 'Client logo 2' },
  { src: 'https://iili.io/KeLxIpf.png', alt: 'Client logo 3' },
  { src: 'https://iili.io/KeLxo2n.png', alt: 'Client logo 4' },
  { src: 'https://iili.io/KeLxRQ2.png', alt: 'Client logo 5' },
  { src: 'https://iili.io/KeLx7BS.png', alt: 'Client logo 6' },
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
            <div key={index} className="w-32 h-16 flex items-center justify-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={100}
                height={40}
                className="object-contain filter grayscale hover:filter-none transition-all duration-300"
              />
            </div>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background to-transparent"></div>
      </div>
    </div>
  );
}
