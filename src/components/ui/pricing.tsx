
"use client";
import { Sparkles as SparklesComp } from "@/components/ui/sparkles";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { BorderBeam } from "@/components/ui/border-beam";
import * as Pricing from "@/components/ui/pricing-card";
import { Button } from "./button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Anubis BP",
    description: "Stealth sniper kit — silent, precise takedowns now",
    price: 5,
    yearlyPrice: 50,
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Silent Aimbot",
      "Aimbot FOV value",
      "Draw FOV as Circle",
      "Skip Knocked Enemies",
      "Show Current Aim Position",
      "Draw Line to Target Bone",
      "Low CPU Usage",
      "Customizable Aim Smoothing",
    ],
  },
  {
    name: "Vnhax BP",
    description: "Boost PUBG performance safely for competitive ranks",
    price: 5,
    yearlyPrice: 50,
    buttonText: "Get started",
    buttonVariant: "default" as const,
    popular: true,
    includes: [
      "100% Safe & Secure",
      "Special Kill Effects",
      "Best Recoil Control",
      "ESP, Skins & Aimbot",
      "Integrated Emulator Bypass",
      "Easy One-Click Setup",
      "Regular Undetected Updates",
      "Low Resource Usage",
    ],
  },
  {
    name: "Redeye BP",
    description: "Aggressive toolkit for full-map awareness & wins",
    price: 5,
    yearlyPrice: 50,
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Players, Bots & Airdrop ESP",
      "HWID Spoofer & Emulator Bypass",
      "Aimbot & Recoil Control",
      "Radar & Item Visuals",
      "24/7 Dedicated Support",
      "Intuitive HUD",
      "Auto-Config Presets",
      "Priority Updates",
    ],
  },
];

export default function PricingSection() {
  const pricingRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.35,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -18,
      opacity: 0,
    },
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container && window.innerWidth < 768) {
      const cardToCenter = container.children[1] as HTMLElement;
      if (cardToCenter) {
        const containerWidth = container.offsetWidth;
        const cardWidth = cardToCenter.offsetWidth;
        const scrollLeft = cardToCenter.offsetLeft - (containerWidth - cardWidth) / 2;
        container.scrollLeft = scrollLeft;
      }
    }
  }, []);

  return (
    <div className="mx-auto relative py-12 sm:py-16" ref={pricingRef}>
      <div className="absolute top-0 -z-10 h-96 w-screen [mask-image:radial-gradient(50%_50%,white,transparent)]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/.05)_1px,transparent_1px)] bg-[size:70px_80px] opacity-50 dark:opacity-100" />
        <SparklesComp
          density={1800}
          direction="bottom"
          speed={1}
          color="hsl(var(--foreground))"
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />
      </div>

      <article className="text-center mb-6 pt-12 sm:pt-16 max-w-3xl mx-auto space-y-2 relative z-10 px-4">
        <h2 className="text-3xl sm:text-4xl font-headline font-medium text-black dark:text-white">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
            staggerFrom="first"
            reverse={true}
            containerClassName="justify-center "
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 40,
              delay: 0,
            }}
          >
            Plans that works best for your
          </VerticalCutReveal>
        </h2>

        <TimelineContent
          as="p"
          animationNum={0}
          timelineRef={pricingRef}
          customVariants={revealVariants}
          className="text-gray-600 dark:text-gray-300 text-sm sm:text-base"
        >
          Trusted by millions, We help teams all around the world, Explore which
          option is right for you.
        </TimelineContent>
      </article>

      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 place-items-stretch max-w-5xl gap-6 py-6 mx-auto relative z-10 md:overflow-visible scrollbar-hide px-[17.5vw] md:px-0 items-stretch"
      >
        {plans.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={2 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="w-[65vw] md:w-full flex-shrink-0 snap-center h-full flex"
          >
            <Pricing.Card
              className={cn(
                "h-full",
                plan.popular ? "z-20 animate-bg-color-change" : "z-10",
                "bg-white/60 dark:bg-black/20"
              )}
            >
              {plan.popular && (
                <BorderBeam
                  size={220}
                  duration={10}
                  colorFrom="hsla(217, 91%, 60%, 0.16)"
                  colorTo="hsla(280, 88%, 60%, 0.28)"
                />
              )}

              <Pricing.Header
                className={cn(
                  "px-6 py-5 relative overflow-hidden",
                  plan.popular ? 'dark:bg-transparent' : 'bg-muted/30 dark:bg-black/20'
                )}
                style={plan.popular ? { 
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                } : {}}
              >
                 <div className="absolute inset-0 bg-black/50 rounded-2xl z-0" style={plan.popular ? { backgroundImage: 'url(https://iili.io/fRnRewv.png)', backgroundSize: 'cover', backgroundPosition: 'center' } : {}} />
                <div className="relative z-10">
                  <Pricing.Plan>
                    <Pricing.PlanName className={cn(plan.popular && 'text-white font-bold')}>{plan.name}</Pricing.PlanName>
                    {plan.popular && (
                      <Pricing.Badge className="glass-badge">
                        Most Popular
                      </Pricing.Badge>
                    )}
                  </Pricing.Plan>

                  <Pricing.Price>
                    <Pricing.MainPrice className={cn(plan.popular && 'text-white font-bold')}>
                      ${plan.price}
                    </Pricing.MainPrice>
                    <Pricing.Period className={cn(plan.popular ? 'text-white/80 font-medium' : 'text-foreground/80')}>/ Starting</Pricing.Period>
                  </Pricing.Price>

                  <Pricing.Description className={cn(plan.popular ? 'text-white/90' : 'text-muted-foreground')}>{plan.description}</Pricing.Description>
                </div>
              </Pricing.Header>

              <Pricing.Body className="px-6 pb-6 pt-0 md:pt-4 flex flex-col gap-4">
                <Button
                  variant={plan.buttonVariant}
                  className="w-full transition-all hover:scale-105 hover:shadow-lg glass-cta"
                >
                  {plan.buttonText}
                </Button>

                <Pricing.List>
                  {plan.includes.map((feature, i) => (
                    <Pricing.ListItem key={i}>
                       <Check className="h-4 w-4 text-primary mr-2" />
                      <span>{feature}</span>
                    </Pricing.ListItem>
                  ))}
                </Pricing.List>
              </Pricing.Body>
            </Pricing.Card>
          </TimelineContent>
        ))}
      </div>

      {/* GLOBAL STYLES FOR LIQUID GLASS */}
      <style jsx global>{`
        /* equal card sizing */
        @media (min-width: 768px) {
          .card-equal {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        }

        /* base white liquid glass background – simple & clean corners */
        .liquid-glass {
          position: relative;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        
        .dark .liquid-glass {
            background: rgba(0, 0, 0, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .liquid-glass:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 60px rgba(15, 23, 42, 0.12);
        }

        /* header neutral white glass – radius matches card */
        .liquid-header {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .dark .liquid-header {
            background: rgba(0, 0, 0, 0.1);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* middle card header – tinted colored glass */
        .liquid-header-popular {
          background: linear-gradient(
            145deg,
            hsla(222, 89%, 60%, 0.25),
            hsla(347, 96%, 63%, 0.25)
          );
          border-bottom-color: rgba(63, 94, 251, 0.35);
        }
        
        .dark .liquid-header-popular {
          color: #ffffff;
        }
        
        .dark .liquid-header-popular h3,
        .dark .liquid-header-popular span {
          color: #ffffff;
        }

        /* badge */
        .glass-badge {
          display: inline-block;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(148, 163, 184, 0.4);
          color: #020617;
          font-weight: 600;
          font-size: 0.78rem;
        }

        .dark .glass-badge {
          background: rgba(0, 0, 0, 0.7);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        /* CTA as glass button */
        .glass-cta {
          background: rgba(255, 255, 255, 0.98);
          border: 1px solid rgba(148, 163, 184, 0.4);
          color: #020617;
          box-shadow: 0 10px 26px rgba(15, 23, 42, 0.12);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 12px;
        }
        .glass-cta:hover {
          transform: translateY(-2px) scale(1.01);
        }

        .dark .glass-cta {
            background: rgba(0, 0, 0, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #ffffff;
        }


        @media (prefers-reduced-motion: reduce) {
          .liquid-glass,
          .liquid-toggle .liquid-toggle-knob {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
