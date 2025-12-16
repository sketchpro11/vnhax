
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
    title: "PC PRODUCTS",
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
        <section className="relative pt-36 sm:pt-48 pb-16 text-center px-4 overflow-hidden">
             <div className="absolute top-0 left-0 -z-10 h-full w-full bg-white dark:bg-black">
                <div className="absolute inset-0 h-full w-full bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.1),rgba(255,255,255,0))]"></div>
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-4 font-headline tracking-tight" 
                >
                    PC Gaming Products
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" 
                >
                    Unlock your potential with our suite of premium tools. Find the perfect product to elevate your gameplay.
                </motion.p>
            </div>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-12 w-full max-w-4xl aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-border mx-auto"
            >
                <Image 
                    src="https://iili.io/fcCq6aj.jpg"
                    alt="PC Gaming Products Showcase"
                    fill
                    className="object-cover"
                />
            </motion.div>
        </section>
        
        <PricingSection />
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}
