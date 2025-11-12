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
      icon: <Laptop />,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <Smartphone />,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <Tablet />,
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
  const words = ['Better ', 'Perfect', 'Unique '];

  return (
    <div className="relative dark:bg-black bg-white overflow-x-hidden">
      <HomeHeader />
      
      <div className="relative">
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>

        <div className="pointer-events-none absolute inset-0 flex w-full justify-end [mask-image:radial-gradient(transparent_5%,white)]">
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

        <section className="relative flex min-h-[90vh] lg:min-h-screen flex-col items-center justify-center pt-0 lg:pt-20 pb-8">
            <article className="h-full w-full flex flex-col items-center relative z-[2] px-4">
            <NewItemsLoading />
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-center font-headline font-semibold tracking-tight text-black dark:text-white mt-4">
                    <span className="text-4xl sm:text-5xl md:text-6xl text-black dark:text-white block pb-2">
                    Don't Just Visit, Use Vnhax.
                    </span>
                </h1>
                 <div className="flex items-baseline justify-center text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-bold">
                    <span className="text-black dark:text-white" style={{fontStyle: 'normal', fontWeight: 700, lineHeight: 1, verticalAlign: 'middle'}}>Vnhax&nbsp;</span>
                    <WordAnimator words={words} />
                    <span className="text-black dark:text-white" style={{fontStyle: 'normal', fontWeight: 700, lineHeight: 1, verticalAlign: 'middle'}}>&nbsp;Ones.</span>
                </div>
            </div>
            <p className="mx-auto w-full sm:w-[85%] lg:w-[800px] text-center text-base sm:text-lg mt-6 text-black/80 dark:text-white/80">
                Vnhax provides powerful tools and drivers for PUBG Mobile —
                improving performance, boosting gameplay, and ensuring a safe,
                secure experience for every gamer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 w-full max-w-xs sm:max-w-xl">
                 <Link href="https://vnhax.site/download/" target="_blank" rel="noopener noreferrer" className="w-full">
                    <LiquidGlass 
                      className="w-full rounded-lg hover-shimmer-button"
                    >
                        <div className="flex items-center justify-center gap-4 py-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M6.5 18v-.09c0-.865 0-1.659.087-2.304c.095-.711.32-1.463.938-2.08c.618-.619 1.37-.844 2.08-.94c.646-.086 1.44-.086 2.306-.086h.178c.866 0 1.66 0 2.305.087c.711.095 1.463.32 2.08.938c.619.618.844 1.37.94 2.08c.085.637.086 1.416.086 2.267c2.573-.55 4.5-2.812 4.5-5.52c0-2.47-1.607-4.572-3.845-5.337C17.837 4.194 15.415 2 12.476 2C9.32 2 6.762 4.528 6.762 7.647c0 .69.125 1.35.354 1.962a4.356 4.356 0 0 0-.83-.08C3.919 9.53 2 11.426 2 13.765C2 16.104 3.919 18 6.286 18H6.5Z" opacity=".5"/><path fillRule="evenodd" d="M12 22c-1.886 0-2.828 0-3.414-.586C8 20.828 8 19.886 8 18c0-1.886 0-2.828.586-3.414C9.172 14 10.114 14 12 14c1.886 0 2.828 0 3.414.586C16 15.172 16 16.114 16 18c0 1.886 0 2.828-.586 3.414C14.828 22 13.886 22 12 22Zm1.805-3.084l-1.334 1.333a.667.667 0 0 1-.942 0l-1.334-1.333a.667.667 0 1 1 .943-.943l.195.195v-1.946a.667.667 0 0 1 1.334 0v1.946l.195-.195a.667.667 0 0 1 .943.943Z" clipRule="evenodd"/></g></svg>
                            <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-black dark:text-white">
                                Download
                            </span>
                        </div>
                    </LiquidGlass>
                </Link>
                <Link href="https://discord.gg/Dfrtu2tZeU" target="_blank" rel="noopener noreferrer" className="w-full">
                    <LiquidGlass className="w-full !py-4 rounded-lg bg-primary hover-shimmer-button">
                        <div className="flex items-center justify-center gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="currentColor"><g fill="currentColor"><path d="m235.21 185.59l-67 29.7a8.15 8.15 0 0 1-11-4.56L147 183.06a190.5 190.5 0 0 1-19 .94a190.5 190.5 0 0 1-19-.94l-10.25 27.67a8.15 8.15 0 0 1-11 4.56l-67-29.7a8 8 0 0 1-4.55-9.24L45.77 60a8.08 8.08 0 0 1 6.54-6l36.06-5.92a8.1 8.1 0 0 1 9.21 6l5 19.63a192.32 192.32 0 0 1 50.88 0l5-19.63a8.1 8.1 0 0 1 9.21-6L203.69 54a8.08 8.08 0 0 1 6.54 6l29.53 116.37a8 8 0 0 1-4.55 9.22Z" opacity=".2"/><path d="M104 140a12 12 0 1 1-12-12a12 12 0 0 1 12 12Zm60-12a12 12 0 1 0 12 12a12 12 0 0 0-12-12Zm74.45 64.9l-67 29.71a16.17 16.17 0 0 1-21.71-9.1l-8.11-22q-6.72.45-13.63.46t-13.63-.46l-8.11 22a16.18 16.18 0 0 1-21.71 9.1l-67-29.71a15.94 15.94 0 0 1-9.06-18.51L38 58a16.08 16.08 0 0 1 13-11.87l36.06-5.92a16.21 16.21 0 0 1 18.26 11.88l3.26 12.83Q118.11 64 128 64t19.4.92l3.26-12.83a16.22 16.22 0 0 1 18.26-11.88L205 46.13A16.08 16.08 0 0 1 218 58l29.53 116.38a15.94 15.94 0 0 1-9.08 18.52ZM232 178.28L202.47 62h-.08l-36.06-6a.17.17 0 0 0-.17 0l-2.83 11.14c5 .94 10 2.06 14.83 3.42A8 8 0 0 1 176 86.31a8.09 8.09 0 0 1-2.16-.3A172.25 172.25 0 0 0 128 80a172.25 172.25 0 0 0-45.84 6a8 8 0 1 1-4.32-15.4c4.82-1.36 9.78-2.48 14.82-3.42L89.83 56a.21.21 0 0 0-.12 0l-36.1 5.92a.24.24 0 0 0-.09 0L24 178.33L91 208a.21.21 0 0 0 .22 0L98 189.72a173.2 173.2 0 0 1-20.14-4.32a8 8 0 0 1 4.3-15.4a171.85 171.85 0 0 0 45.84 6a171.85 171.85 0 0 0 45.84-6a8 8 0 0 1 4.32 15.41a173.2 173.2 0 0 1-20.16 4.31l6.75 18.28a.22.22 0 0 0 .21 0Z"/></g></svg>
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
