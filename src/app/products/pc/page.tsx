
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
        <section className="relative pt-28 sm:pt-32 lg:pt-48 pb-16 px-4 flex items-center justify-center text-center">
            <div className="absolute inset-0 -z-10 h-full w-full">
                <Image
                    src="https://iili.io/fcCq6aj.jpg"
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

        
        <PricingSection />
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}
