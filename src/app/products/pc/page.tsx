
'use client'
import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import HomeHeader from '../../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Laptop, Smartphone, Tablet } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const PricingSection = dynamic(() => import('@/components/ui/pricing'), { loading: () => null });


// --- Utility Functions & Components ---

// Custom cn utility function to replace external import
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

// --- Data ---
const productCards = [
  {
    title: "Vnhax VIP",
    description: "The ultimate all-in-one optimizer.",
    features: [
      '100% Safe & Secure',
      'Special Kill Effects',
      'Best Recoil Control',
      'ESP, Skins & Aimbot',
      'Integrated Emulator Bypass',
      'Easy One-Click Setup',
      'Regular Undetected Updates',
      'Low Resource Usage',
    ],
    icon: <Laptop />,
    href: "/products/pc/vnhax-vip",
    popular: true,
  },
  {
    title: "RedEye",
    description: "Full map awareness toolkit.",
    features: [
      'Players, Bots & Airdrop ESP',
      'HWID Spoofer & Emulator Bypass',
      'Aimbot & Recoil Control',
      'Radar & Item Visuals',
      '24/7 Dedicated Support',
      'Intuitive HUD',
      'Auto-Config Presets',
      'Priority Updates',
    ],
    icon: <Smartphone />,
    href: "/products/pc/redeye",
    popular: false,
  },
  {
    title: "Anubis",
    description: "Stealth-focused precision tools.",
     features: [
      'Silent Aimbot',
      'Aimbot FOV value',
      'Draw FOV as Circle',
      'Skip Knocked Enemies',
      'Show Current Aim Position',
      'Draw Line to Target Bone',
      'Low CPU Usage',
      'Customizable Aim Smoothing',
    ],
    icon: <Tablet />,
    href: "/products/pc/anubis",
    popular: false,
  },
];


export default function PCProductsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-['Inter'] overflow-hidden">
      <HomeHeader /> 
      
      <main className="relative z-10"> 
        <section className="relative pt-28 sm:pt-32 lg:pt-48 pb-16 px-4 flex items-center justify-center text-center">
            <div className="absolute inset-0 -z-10 h-full w-full">
                <Image
                    src="https://iili.io/fRnRewv.png"
                    alt="PC Gaming Banner"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 font-space-grotesk tracking-tight">
                    PC Gaming Products
                </h1>
                <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto font-light px-4 sm:px-0">
                    Unlock your potential with our suite of premium tools. Find the perfect product to elevate your gameplay.
                </p>
            </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"> 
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
                        <CardTitle className="pb-1 font-headline">{card.title}</CardTitle>
                        <CardDescription className="font-headline">{card.description}</CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
        </div>
        <PricingSection />
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}
