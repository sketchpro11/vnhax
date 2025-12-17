
'use client'
import React from 'react';
import { Check, ArrowRight, Play } from 'lucide-react';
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
    title: "Redeye",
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
        <section className="relative w-full pt-32 pb-16 px-4">
          <div className="container mx-auto">
              <div className="relative rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 flex">
                      <div className="w-full lg:w-1/2 bg-[#1a1a1a]"></div>
                      <div className="w-full lg:w-1/2 bg-[#d73c3c]"></div>
                  </div>
                  
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center py-16">
                      <div className="grid lg:grid-cols-2 items-center gap-8 w-full">
                          <motion.div 
                              initial={{ opacity: 0, x: -50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="text-white text-center lg:text-left"
                          >
                              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-wider font-headline" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.5)' }}>
                                  Connect to a world of gaming wonders
                              </h1>
                              <p className="mt-4 text-base md:text-lg text-gray-300 max-w-lg mx-auto lg:mx-0">
                                  It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum.
                              </p>
                              
                              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                                  <button className="flex items-center gap-3 text-lg font-semibold hover:text-orange-400 transition-colors">
                                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                                          <Play className="w-5 h-5 text-white fill-white" />
                                      </div>
                                      <span>WATCH GAME PLAY</span>
                                  </button>
                                  <Link href="/signup">
                                      <button className="bg-orange-500 text-white font-bold py-3 px-8 rounded-md hover:bg-orange-600 transition-colors text-lg">
                                          Join
                                      </button>
                                  </Link>
                              </div>

                              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6">
                                  <svg className="h-6 w-auto" viewBox="0 0 49 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M43.34 14.19v-1.12h-2.1v1.12h2.1zM34.8 17.55c-1.82 0-3.29-1.5-3.29-3.36s1.47-3.36 3.29-3.36c1.82 0 3.29 1.5 3.29 3.36.02 1.86-1.45 3.36-3.29 3.36zm0-5.6c-1.21 0-2.17 1-2.17 2.24s.96 2.24 2.17 2.24c1.21 0 2.17-1 2.17-2.24 0-1.24-.96-2.24-2.17-2.24zM47.74 10.83v6.72h-1.12v-2.1h-2.1v2.1h-1.12v-6.72h1.12v2.94h2.1v-2.94h1.12zM28.01 10.83h1.12v6.72h-1.12v-6.72zM27.27 15.39c0 .7-.46 1.12-.95 1.12h-2.1v1.05h-1.12v-6.72h3.2c.58 0 1.05.45 1.05 1.05v3.5zm-1.12-2.38v-1.12h-2.07v4.62h2.07v-1.12h-1.07v-1.26h1.07v-1.12zM15.83 17.55c-1.82 0-3.29-1.5-3.29-3.36s1.47-3.36 3.29-3.36c1.82 0 3.29 1.5 3.29 3.36.02 1.86-1.45 3.36-3.29 3.36zm0-5.6c-1.21 0-2.17 1-2.17 2.24s.96 2.24 2.17 2.24c1.21 0 2.17-1 2.17-2.24 0-1.24-.96-2.24-2.17-2.24zM8.37 11.95v-1.12h1.05v1.12H8.37zm-2.07 1.12h-1.1v-1.1h1.1v1.1zm2.07 1.12v-1.12h-2.1v1.12h2.1zM0 10.83h1.12v1.12H0v-1.12zm9.42 2.24v-2.24h-1.1v2.24h1.1zM4.17 10.83h1.12v6.72H4.17v-6.72zM11.59 10.83H10.5v6.72h1.09v-6.72z" fill="currentColor"></path></svg>
                                  <svg className="h-4 w-auto" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 1h-13L.07 8.24l1.43 6.76h13l1.43-6.76L14.5 1zM9.25 11.5H6.75l-1-4h4.5l-1 4z" fill="currentColor"></path></svg>
                                  <svg className="h-4 w-auto" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M0 0h7.5v7.5H0V0zm8.5 0H16v7.5H8.5V0zM0 8.5h7.5V16H0V8.5zm8.5 8.5H16V8.5H8.5V17z" fill-rule="evenodd" clip-rule="evenodd"></path></svg>
                              </div>
                          </motion.div>
                          <div className="relative h-full flex items-center justify-center">
                             <motion.div 
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="relative hidden lg:block"
                            >
                                <Image 
                                    src="https://iili.io/fcOfbUb.png" 
                                    alt="Gaming Character"
                                    width={500}
                                    height={600}
                                    className="relative z-10 object-contain max-h-[60vh]"
                                />
                            </motion.div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
        </section>
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}
