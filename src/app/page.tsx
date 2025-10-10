
'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import HomeHeader from './header';
import NewItemsLoading from './new-items-loading';
import WordAnimator from './word-animator';
import MinimalistDock from '@/components/ui/minimal-dock';
import ParticleButton from '@/components/ui/particle-button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Radio, Users, Handshake, ScrollText, ShieldAlert, ArrowRight, Phone, FileWarning, Map, HelpCircle, Leaf, ShieldCheck, FileText, Laptop, Smartphone, Tablet } from 'lucide-react';
import Link from 'next/link';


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
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFY2n.png" alt="Android Products" width={24} height={24} /></div>,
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
  const [localTheme, setLocalTheme] = useState<'light' | 'dark'>('light');

  const [blocks, setBlocks] = useState<JSX.Element[]>([]);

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
      const { innerWidth, innerHeight } = window;
      const blockSize = innerWidth * 0.06; // Using 6vw for the block size
      const amountOfBlocks = Math.ceil(innerHeight / blockSize);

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

    updateBlocks();
    window.addEventListener('resize', updateBlocks);

    return () => window.removeEventListener('resize', updateBlocks);
  }, [activeDivs]);
  const words = ['Better ', 'Perfect', 'Modern ', 'Unique '];
  return (
    <div className={localTheme === 'dark' ? 'dark' : 'light'}>
      <HomeHeader localTheme={localTheme} setLocalTheme={setLocalTheme} />
      <section className=" h-screen  overflow-hidden  relative pb-20 dark:bg-black bg-white  ">
        <div className="absolute inset-0 -z-0 h-screen w-full  dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0  h-screen w-full items-center px-5 py-24  bg-gradient-to-t dark:from-[#050505] from-white from-0% to-transparent to-60%"></div>

        <div className="pointer-events-none absolute inset-0  flex w-screen  justify-end [mask-image:radial-gradient(transparent_5%,white)]">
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
        <article className="h-full w-full flex flex-col items-center relative z-[2] px-4 pt-36 sm:pt-48">
          <NewItemsLoading />
          <h1 className="text-center font-headline font-semibold tracking-tight text-black dark:text-white mt-4">
            <span className="text-4xl sm:text-5xl md:text-6xl text-black dark:text-white block pb-2">
              Don't Just Visit, Use Vnhax.
            </span>{' '}
            <span className="relative translate-x-0 flex gap-2 justify-center text-4xl sm:text-5xl md:text-7xl xl:text-8xl">
              Vnahx{' '}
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 w-full max-w-sm sm:max-w-xl">
            <ParticleButton
              className="w-full rounded-full border border-neutral-200 dark:border-neutral-800 !py-4"
            >
              <Image
                src="https://iili.io/KwWNaLX.png"
                alt="Download"
                width={24}
                height={24}
              />
              <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-black dark:text-white">
                Download
              </span>
            </ParticleButton>
            <ParticleButton
              className="w-full rounded-full !bg-[#334cec] !py-4"
            >
               <Image
                src="https://iili.io/KjDgb1V.png"
                alt="Discord"
                width={24}
                height={24}
              />
              <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-white">
                Join Discord
              </span>
            </ParticleButton>
          </div>
        </article>
        <div className="flex h-screen overflow-hidden top-0 left-0  inset-0  z-0 absolute">
          {blocks}
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200">
           <div className="grid grid-cols-1 md:grid-cols-[4fr,1fr] gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {productCards.map((card) => (
                  <Link href={card.href} key={card.title}>
                    <Card className="dark:bg-[#09090B] dark:border-[#F9FAFB]/10 hover:bg-accent transition-colors h-full border-transparent hover:border-border relative overflow-hidden group hover:shadow-lg bg-white">
                      <div className="absolute inset-0 z-0 opacity-100 transition-opacity duration-300">
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-100 transition-opacity duration-300"></div>
                         <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <CardHeader className="relative z-10 h-full flex flex-col justify-between">
                        <div>{card.icon}</div>
                        <div>
                          <CardTitle className="pb-1">{card.title}</CardTitle>
                          <CardDescription>{card.description}</CardDescription>
                        </div>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
              <div className="flex flex-col justify-center gap-2 border-l border-border pl-6">
                {productLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground dark:hover:bg-white dark:hover:text-black hover:bg-accent transition-colors p-1 rounded-md">
                    {link.icon}
                    <span>{link.title}</span>
                  </Link>
                ))}
              </div>
            </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {legalLargeCards.map((card, index) => (
                <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 bg-white dark:bg-card">
                  <div className="absolute inset-0 z-0 opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] opacity-20 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardHeader className="h-full flex flex-col justify-between relative z-10">
                    <div style={{ color: '#334CEC' }}>{card.icon}</div>
                    <div>
                        <CardTitle className="pt-2">{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <ArrowRight className="absolute top-4 right-4 w-6 h-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform -rotate-45 group-hover:rotate-0 z-10" />
                </Card>
              ))}
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {legalBottomCards.map((card, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card">
                    <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                      <div>
                          <CardTitle className="text-base">{card.title}</CardTitle>
                          <CardDescription>{card.description}</CardDescription>
                      </div>
                      <div style={{ color: '#334CEC' }}>{card.icon}</div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {legalRightCards.map((card, index) => (
                <Card key={index} className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card">
                  <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                      <div>
                          <CardTitle>{card.title}</CardTitle>
                          <CardDescription>{card.description}</CardDescription>
                      </div>
                      <div style={{ color: '#334CEC' }}>{card.icon}</div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-10 inset-x-0 w-full h-fit flex items-center justify-center">
        <MinimalistDock />
      </div>
    </div>
  );
}

    

    