
'use client'
import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import HomeHeader from '../../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- Utility Functions & Components ---

// Custom cn utility function to replace external import
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

// --- Data ---
const vnhaxFeatures = [
  '100% Safe & Secure',
  'Special Kill Effects',
  'Best Recoil Control',
  'ESP, Skins & Aimbot',
  'Integrated Emulator Bypass',
  'Easy One-Click Setup',
  'Regular Undetected Updates',
  'Low Resource Usage',
];

const redeyeFeatures = [
  'Players, Bots & Airdrop ESP',
  'HWID Spoofer & Emulator Bypass',
  'Aimbot & Recoil Control',
  'Radar & Item Visuals',
  '24/7 Dedicated Support',
  'Intuitive HUD',
  'Auto-Config Presets',
  'Priority Updates',
];

const anubisFeatures = [
  'Silent Aimbot',
  'Aimbot FOV value',
  'Draw FOV as Circle',
  'Skip Knocked Enemies',
  'Show Current Aim Position',
  'Draw Line to Target Bone',
  'Low CPU Usage',
  'Customizable Aim Smoothing',
];

// --- Components ---

const PricingCard = ({ title, features, isPopular = false, description }: { title: string; features: string[]; isPopular?: boolean; description?: string }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={cn(
        'relative w-full mx-auto flex flex-col h-full rounded-2xl border border-border/50 overflow-hidden bg-card/80 backdrop-blur-sm',
        isPopular ? 'shadow-2xl shadow-primary/20' : 'shadow-lg'
      )}
    >
      {isPopular && (
        <div 
          className="absolute top-0 right-6 transform -translate-y-1/2 
                     bg-primary text-primary-foreground 
                     text-xs font-bold uppercase tracking-wider px-4 py-1.5 
                     rounded-full z-10 shadow-lg" 
        >
          Popular
        </div>
      )}

      <div className="p-6 flex flex-col h-full">
        <div className="text-left mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2 font-space-grotesk">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <ul className="space-y-3 mb-8 flex-grow">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5"/> 
              <span className="text-sm text-muted-foreground font-space-grotesk break-words">{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <button
            className={cn(
              "w-full py-3.5 rounded-lg text-base font-bold transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group", 
              isPopular
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/30"
                : "bg-muted text-foreground hover:bg-muted/80"
            )}
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};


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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch"> 
                <PricingCard title="Vnhax VIP" features={vnhaxFeatures} description="The ultimate all-in-one optimizer." isPopular={true} />
                <PricingCard title="RedEye" features={redeyeFeatures} description="Full map awareness toolkit." />
                <PricingCard title="Anubis" features={anubisFeatures} description="Stealth-focused precision tools." />
            </div>
        </div>
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}
