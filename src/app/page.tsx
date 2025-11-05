
'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import HomeHeader from './header';
import NewItemsLoading from './new-items-loading';
import WordAnimator from './word-animator';
import MinimalistDock from '@/components/ui/minimal-dock';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Radio, Users, Handshake, ScrollText, ShieldAlert, ArrowRight, Phone, FileWarning, Map, HelpCircle, Leaf, ShieldCheck, FileText, Laptop, Smartphone, Tablet } from 'lucide-react';
import Link from 'next/link';
import { AnimatedTooltipPreview } from './animated-tooltip-preview';
import { motion, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';
import LogoCloud from './logo-cloud';
import HowItWorks from '@/components/how-it-works';
import { LiquidGlass } from '@/components/ui/liquid-glass';
import SlideButton from "@/components/ui/slide-button";

const PricingSection = dynamic(() => import('@/components/ui/pricing'), { loading: () => null });
const ClientFeedback = dynamic(() => import('@/components/sections/client-feedback'), { loading: () => null });
const FaqSection = dynamic(() => import('@/components/sections/faq-section'), { loading: () => null });
const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });


const productCards = [
    {
      title: "PC Products",
      description: "PC Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFR1t.png" alt="PC Products" width={24} height={24} /></div>,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFa7s.png" alt="iOS Products" width={24} height={24} /></div>,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <div className="p_1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFY2n.png" alt="Android Products" width={24} height={24} /></div>,
      href: "/products/android",
    },
  ];

  const productLinks = [
    {
      title: "Errors",
      href: "/errors",
      icon: <ShieldAlert size={20} />,
    },
    {
      title: "Changelog",
      href: "/changelog",
      icon: <ScrollText size={20} />,
    },
    {
      title: "Apply Reseller",
      href: "/reseller",
      icon: <Users size={20} />,
    },
    {
      title: "Apply Streaming",
      href: "/streaming",
      icon: <Handshake size={20} />,
    },
    {
      title: "Apply Social Media",
      href: "/social-media",
      icon: <Radio size={20} />,
    },
  ];

  const legalLargeCards = [
    {
      icon: <Users className="w-8 h-8 text-muted-foreground" />,
      title: "About Us",
      description: "Learn more about our story and team",
    },
    {
      icon: <Phone className="w-8 h-8 text-muted-foreground" />,
      title: "Contact Us",
      description: "Get in touch with our team for support.",
    },
  ]

  const legalRightCards = [
    {
      icon: <Map className="w-6 h-6 text-muted-foreground" />,
      title: "Sitemap",
      description: "Explore our site for SEO and crawling.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-muted-foreground" />,
      title: "Blog",
      description: "Insights, tutorials, and announcements.",
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-muted-foreground" />,
      title: "FAQ",
      description: "Find answers to your questions.",
    },
  ]

  const legalBottomCards = [
    {
      icon: <FileText className="w-6 h-6 text-muted-foreground" />,
      title: "Terms of Service",
      description: "Understand how we operate.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-muted-foreground" />,
      title: "Privacy Policy",
      description: "How we protect your data.",
    },
    {
      icon: <FileWarning className="w-6 h-6 text-muted-foreground" />,
      title: "Disclaimer",
      description: "Important legal information.",
    },
  ]


export default function Home() {
  const [blocks, setBlocks] = useState<JSX.Element[]>([]);
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: false, amount: 0.2 });


  const activeDivs = useMemo(
    () => ({
      0: new Set([4, 1]),
      2: new Set([3]),
      4: new Set([2, 5, 8]),
      5: new Set([4]),
      6: new Set([0]),
      7: new Set([1]),
      10: new Set([3]),
      12: new Set([7]),
      13: new Set([2, 4]),
      14: new Set([1, 5]),
      15: new Set([3, 6]),
    }),
    [], // No dependencies, so `activeDivs` will only be created once
  );
  useEffect(() => {
    const updateBlocks = () => {
      if (typeof window === 'undefined') return;
      const { innerHeight } = document.documentElement;
      const { innerWidth } = window;
      const blockSize = innerWidth * 0.06; // Using 6vw for the block size
      // Use document.documentElement.scrollHeight to get the height of the entire page
      const amountOfBlocks = Math.ceil(document.documentElement.scrollHeight / blockSize);

      const newBlocks = Array.from({ length: 17 }, (_, columnIndex) => (
        <div key={columnIndex} className="w-[6vw] h-full">
          {Array.from({ length: amountOfBlocks }, (_, rowIndex) => (
            <div
              key={rowIndex}
              className={`h-[6vw] w-full border-[1px] dark:border-[rgba(255,255,255,0.015)] border-gray-50 ${
                activeDivs[columnIndex]?.has(rowIndex)
                  ? 'dark:bg-[rgba(255,255,255,0.03)] bg-gray-50'
                  : ''
              }`}
              style={{ height: `${blockSize}px` }}
            ></div>
          ))}
        </div>
      ));
      setBlocks(newBlocks);
    };

    // A small delay to allow the page to render fully before calculating height
    const timer = setTimeout(updateBlocks, 100);
    window.addEventListener('resize', updateBlocks);

    return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', updateBlocks);
    }
  }, [activeDivs]);
  const words = ['Better ', 'Perfect', 'Modern ', 'Unique '];

  return (
    <div className="relative dark:bg-black bg-white">
      <HomeHeader />
      
      <div className="relative">
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>

        <div className="pointer-events-none absolute inset-0 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)]">
          <svg
            width="1512"
            height="1714"
            viewBox="0 0 1512 1714"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2 "
          >
            <g clipPath="url(#clip0_143_13)">
              <g filter="url(#filter0_f_143_13)">
                <path
                  d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                  fill="white"
                  fillOpacity="0.15"
                ></path>
              </g>
            </g>
            <defs>
              <filter
                id="filter0_f_143_13"
                x="-595.645"
                y="38"
                width="1902.26"
                height="1213.13"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood
                  floodOpacity="0"
                  result="BackgroundImageFix"
                ></feFlood>
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                ></feBlend>
                <feGaussianBlur
                  stdDeviation="64"
                  result="effect1_foregroundBlur_143_13"
                ></feGaussianBlur>
              </filter>
              <clipPath id="clip0_143_13">
                <rect width="1512" height="1714" fill="white"></rect>
              </clipPath>
            </defs>
          </svg>
        </div>
        
        <div className="flex h-full overflow-hidden top-0 left-0 inset-0 z-0 absolute">
          {blocks}
        </div>

        <section className="relative pt-32 sm:pt-40 flex flex-col items-center">
            <article className="h-full w-full flex flex-col items-center relative z-[2] px-4">
            <NewItemsLoading />
            <h1 className="text-center font-headline font-semibold tracking-tight text-black dark:text-white mt-4">
                <span className="text-4xl sm:text-5xl md:text-6xl text-black dark:text-white block pb-2">
                Don't Just Visit, Use Vnhax.
                </span>{' '}
                <span className="relative translate-x-0 flex gap-2 justify-center text-4xl sm:text-5xl md:text-7xl xl:text-8xl">
                Vnhax{' '}
                <WordAnimator
                    words={words}
                    duration={5}
                    className=" italic w-fit pr-3 dark:bg-gray-800 bg-gray-200 dark:border-neutral-800 border-neutral-200"
                />{' '}
                Ones.
                </span>
            </h1>
            <p className="mx-auto w-full sm:w-[85%] lg:w-[800px] text-center text-base sm:text-lg mt-6 text-black/80 dark:text-white/80">
                Vnhax provides powerful tools and drivers for PUBG Mobile —
                improving performance, boosting gameplay, and ensuring a safe,
                secure experience for every gamer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 w-full max-w-xs sm:max-w-xl">
                 <Link href="https://vnhax.site/download/" target="_blank" rel="noopener noreferrer" className="w-full">
                    <LiquidGlass 
                      className="w-full !py-4 rounded-full hover-shimmer-button"
                      style={{
                        '--shimmer-color': '#000000',
                      } as React.CSSProperties}
                    >
                        <div className="flex items-center justify-center gap-4">
                            <Image
                                src="https://iili.io/KwWNaLX.png"
                                alt="Download"
                                width={24}
                                height={24}
                            />
                            <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-black dark:text-white">
                                Download
                            </span>
                        </div>
                    </LiquidGlass>
                </Link>
                <Link href="https://discord.gg/Dfrtu2tZeU" target="_blank" rel="noopener noreferrer" className="w-full">
                    <LiquidGlass className="w-full !py-4 rounded-full bg-primary hover-shimmer-button">
                        <div className="flex items-center justify-center gap-4">
                            <Image
                                src="https://iili.io/KjDgb1V.png"
                                alt="Discord"
                                width={24}
                                height={24}
                            />
                            <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-white">
                                Join Discord
                            </span>
                        </div>
                    </LiquidGlass>
                </Link>
            </div>
            
            <div className="mt-12">
                <LogoCloud />
            </div>
            </article>
        </section>
        
        <HowItWorks />
        <PricingSection />
        <ClientFeedback />
        <FaqSection />
        
        <NewsletterSection />
        <div ref={footerRef}>
          <Footer />
        </div>
      </div>


      <motion.div
        className="fixed bottom-10 inset-x-0 w-full h-fit flex items-center justify-center z-50"
        animate={{
            y: isInView ? 100 : 0,
            opacity: isInView ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <MinimalistDock />
      </motion.div>
    </div>
  );
}
