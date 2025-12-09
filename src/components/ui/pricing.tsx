
"use client";
import { Sparkles as SparklesComp } from "@/components/ui/sparkles";
import { TimelineContent } from "@/components/ui/timeline-animation";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { BorderBeam } from "@/components/ui/border-beam";
import * as Pricing from "@/components/ui/pricing-card";
import { Button } from "./button";

const plans = [
  {
    name: "Anubis BP",
    description: "Stealth sniper kit — silent, precise takedowns",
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
      "Priority Updates & Hotfixes",
    ],
  },
];

const PricingSwitch = ({ onSwitch }: { onSwitch: (value: string) => void }) => {
  const [selected, setSelected] = useState("0");

  const handleSwitch = (value: string) => {
    setSelected(value);
    onSwitch(value);
  };

  return (
    <div className="flex justify-center">
      <div
        id="billingToggle"
        className={cn(
          "liquid-toggle relative z-10 mx-auto flex w-fit rounded-full p-1 overflow-hidden",
          "bg-[rgba(255,255,255,0.9)]"
        )}
        role="switch"
        aria-checked={selected === "1"}
      >
        <button
          onClick={() => handleSwitch("0")}
          className={cn(
            "relative z-10 w-fit h-10 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "0" ? "text-white" : "text-foreground"
          )}
        >
          {selected === "0" && (
            <motion.span
              layoutId={"switch"}
              className="liquid-toggle-knob"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Monthly</span>
        </button>

        <button
          onClick={() => handleSwitch("1")}
          className={cn(
            "relative z-10 w-fit h-10 flex-shrink-0 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "1" ? "text-white" : "text-foreground"
          )}
        >
          {selected === "1" && (
            <motion.span
              layoutId={"switch"}
              className="liquid-toggle-knob"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative flex items-center gap-2">Yearly</span>
        </button>
      </div>
    </div>
  );
};

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);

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

  const togglePricingPeriod = (value: string) =>
    setIsYearly(Number.parseInt(value) === 1);

  return (
    <div className="mx-auto relative py-12 sm:py-16 px-4" ref={pricingRef}>
      <div className="absolute top-0 -z-10 h-96 w-screen [mask-image:radial-gradient(50%_50%,white,transparent)]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:70px_80px]" />
        <SparklesComp
          density={1800}
          direction="bottom"
          speed={1}
          color="#FFFFFF"
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />
      </div>

      <article className="text-center mb-6 pt-12 sm:pt-16 max-w-3xl mx-auto space-y-2 relative z-10">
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

        <TimelineContent
          as="div"
          animationNum={1}
          timelineRef={pricingRef}
          customVariants={revealVariants}
        >
          <PricingSwitch onSwitch={togglePricingPeriod} />
        </TimelineContent>
      </article>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-stretch max-w-5xl gap-6 py-6 mx-auto relative z-10">
        {plans.map((plan, index) => (
          <TimelineContent
            key={plan.name}
            as="div"
            animationNum={2 + index}
            timelineRef={pricingRef}
            customVariants={revealVariants}
            className="w-full h-full"
          >
            <Pricing.Card
              className={cn(
                "liquid-glass card-equal h-full",
                plan.popular ? "z-20 animate-bg-color-change" : "z-10"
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
                  "liquid-header px-6 py-5",
                  plan.popular && "liquid-header-popular"
                )}
              >
                <Pricing.Plan>
                  <Pricing.PlanName>{plan.name}</Pricing.PlanName>
                  {plan.popular && (
                    <Pricing.Badge className="glass-badge">
                      Most Popular
                    </Pricing.Badge>
                  )}
                </Pricing.Plan>

                <Pricing.Price>
                  <Pricing.MainPrice>
                    ${isYearly ? plan.yearlyPrice : plan.price}
                  </Pricing.MainPrice>
                  <Pricing.Period>/ Starting</Pricing.Period>
                </Pricing.Price>

                <Pricing.Description>{plan.description}</Pricing.Description>
              </Pricing.Header>

              <Pricing.Body className="px-6 pb-6 pt-4 flex flex-col gap-4">
                <Button
                  variant={plan.buttonVariant}
                  className="w-full transition-all hover:scale-105 hover:shadow-lg glass-cta"
                >
                  {plan.buttonText}
                </Button>

                <Pricing.List className="mt-2">
                  {plan.includes.map((feature, i) => (
                    <Pricing.ListItem key={i}>
                      <span className="h-2.5 w-2.5 bg-muted-foreground/50 rounded-full grid place-content-center mr-3" />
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
        .card-equal {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 540px;
          border-radius: 24px;
        }

        /* base white liquid glass background – simple & clean corners */
        .liquid-glass {
          position: relative;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(18px) saturate(130%);
          -webkit-backdrop-filter: blur(18px) saturate(130%);
          border: 1px solid rgba(230, 230, 230, 0.95);
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
          border-radius: 24px;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .liquid-glass:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 60px rgba(15, 23, 42, 0.12);
        }

        /* header neutral white glass – radius matches card */
        .liquid-header {
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 24px 24px 0 0 !important;
        }

        /* middle card header – tinted colored glass */
        .liquid-header-popular {
          background: linear-gradient(
            145deg,
            rgba(59, 130, 246, 0.25),
            rgba(129, 140, 248, 0.2)
          );
          color: #020617;
          border-bottom-color: rgba(59, 130, 246, 0.35);
        }

        .liquid-header-popular h3,
        .liquid-header-popular span {
          color: #020617;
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

        /* toggle */
        .liquid-toggle {
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(148, 163, 184, 0.5);
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 999px;
        }

        .liquid-toggle .liquid-toggle-knob {
          position: absolute;
          top: 4px;
          left: 4px;
          width: calc(50% - 8px);
          height: calc(100% - 8px);
          background: linear-gradient(
            180deg,
            rgba(37, 99, 235, 0.98),
            rgba(59, 130, 246, 0.95)
          );
          border-radius: 999px;
          border: 1px solid rgba(15, 23, 42, 0.12);
          box-shadow: 0 8px 20px rgba(37, 99, 235, 0.4);
        }

        .liquid-toggle .liquid-toggle-knob[style] {
          transition: transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);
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
