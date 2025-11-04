
'use client';
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export function Web3HeroAnimated() {
  const { theme } = useTheme();
  // Symmetric pillar heights (percent). Tall at edges, low at center.
  const pillars = [92, 84, 78, 70, 62, 54, 46, 34, 18, 34, 46, 54, 62, 70, 78, 84, 92];

  // State to trigger animations once the component is mounted.
  // This ensures animations play on load.
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Set isMounted to true after a short delay to allow the component to render first.
    // This is a common trick to ensure CSS transitions apply on the initial render.
    const timer = setTimeout(() => setIsMounted(true), 100);
    // Cleanup the timer if the component unmounts.
    return () => clearTimeout(timer);
  }, []);

  const isDark = theme === 'dark';

  const backgroundStyle = {
    backgroundImage: isDark
      ? [
          "radial-gradient(80% 55% at 50% 52%, hsla(221, 83%, 53%, 0.3) 0%, hsla(217, 91%, 60%, 0.25) 30%, hsla(240, 10%, 4%, 0.5) 60%, rgba(8,8,12,0.92) 78%, rgba(0,0,0,1) 88%)",
          "radial-gradient(85% 60% at 14% 0%, hsla(217, 91%, 60%, 0.45) 0%, hsla(221, 83%, 53%, 0.35) 30%, rgba(48,24,28,0.0) 64%)",
          "radial-gradient(70% 50% at 86% 22%, rgba(88,112,255,0.40) 0%, rgba(16,18,28,0.0) 55%)",
          "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0) 40%)",
        ].join(",")
      : [
          "radial-gradient(80% 55% at 50% 52%, hsla(221, 83%, 53%, 0.1) 0%, hsla(217, 91%, 60%, 0.08) 30%, hsla(0, 0%, 100%, 0) 60%)",
          "radial-gradient(85% 60% at 14% 0%, hsla(217, 91%, 60%, 0.15) 0%, hsla(221, 83%, 53%, 0.1) 30%, rgba(255,255,255,0) 64%)",
        ].join(","),
    backgroundColor: isDark ? "#000" : "#fff",
  };
  
  const pillarColor = isDark ? "bg-black" : "bg-white";

  return (
    <>
      {/* We inject a <style> tag directly into the component to define our custom
        CSS keyframe animations. This keeps the component fully self-contained.
      */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes subtlePulse {
            0%, 100% {
              opacity: 0.8;
              transform: scale(1);
            }
            50% {
              opacity: 1;
              transform: scale(1.03);
            }
          }
          
          /* We use a class to apply the animation */
          .animate-fadeInUp {
            /* Use 'forwards' to maintain the end state of the animation */
            animation: fadeInUp 0.8s ease-out forwards;
          }
        `}
      </style>

      <section className="relative isolate h-screen overflow-hidden bg-background text-foreground">
        {/* ================== BACKGROUND ================== */}
        {/* Luminous elliptical gradients to emulate the red→violet band and right cool rim */}
        <div
          aria-hidden
          className="absolute inset-0 -z-30"
          style={backgroundStyle}
        />

        {/* Vignette corners for extra contrast */}
        <div aria-hidden className={`absolute inset-0 -z-20 ${isDark ? 'bg-[radial-gradient(140%_120%_at_50%_0%,transparent_60%,rgba(0,0,0,0.85))]' : 'bg-[radial-gradient(140%_120%_at_50%_0%,transparent_70%,rgba(255,255,255,0.85))]'}`} />

        {/* Grid overlay: vertical columns + subtle curved horizontal arcs */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 mix-blend-screen dark:mix-blend-normal opacity-30 dark:opacity-10"
          style={{
            backgroundImage: [
              // Vertical grid lines (major & minor)
              `repeating-linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)'} 0 1px, transparent 1px 96px)`,
              `repeating-linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 0 1px, transparent 1px 24px)`,
              // Curved horizontal arcs via repeating elliptical radial gradient
              `repeating-radial-gradient(80% 55% at 50% 52%, ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'} 0 1px, transparent 1px 120px)`
            ].join(","),
            backgroundBlendMode: "screen",
          }}
        />

        {/* ================== COPY ================== */}
        <div className="relative z-10 mx-auto grid w-full max-w-5xl place-items-center px-6 py-16 md:py-24 lg:py-28 h-full">
          {/* We set opacity to 0 and apply the animation class to trigger the fade-in effect */}
          <div className={`mx-auto text-center ${isMounted ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <span className="inline-flex items-center gap-2 rounded-full bg-foreground/5 px-3 py-1 text-[11px] uppercase tracking-wider text-foreground/70 ring-1 ring-foreground/10 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground/70" /> web3 toolkit
            </span>
            {/* Stagger animations with inline animation-delay */}
            <h1 style={{ animationDelay: '200ms' }} className={`mt-6 text-4xl font-bold tracking-tight md:text-6xl ${isMounted ? 'animate-fadeInUp' : 'opacity-0'}`}>Create and connect your world on web3</h1>
            <p style={{ animationDelay: '300ms' }} className={`mx-auto mt-5 max-w-2xl text-balance text-foreground/80 md:text-lg ${isMounted ? 'animate-fadeInUp' : 'opacity-0'}`}>The essential toolkit for sharing and funding anything—from your latest idea to the next big DAO.</p>
          </div>
        </div>

        {/* ================== PARTNERS ================== */}
        <div className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-6 pb-24">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-70">
            {["git","npm","Lucidchart","wrike","jquery","openstack","servicenow","Paysafe"].map((brand) => (
              <div key={brand} className="text-xs uppercase tracking-wider text-foreground/70">{brand}</div>
            ))}
          </div>
        </div>

        {/* ================== FOREGROUND ================== */}
        {/* Center-bottom rectangular glow with pulse animation */}
        <div
          className="pointer-events-none absolute bottom-[128px] left-1/2 z-0 h-36 w-28 -translate-x-1/2 rounded-md bg-gradient-to-b from-primary/50 via-primary/30 to-transparent"
          style={{ animation: 'subtlePulse 6s ease-in-out infinite' }}
        />

        {/* Stepped pillars silhouette */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[54vh]">
          {/* dark fade */}
          <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-black via-black/90' : 'from-white via-white/90'} to-transparent`} />
          {/* bars */}
          <div className="absolute inset-x-0 bottom-0 flex h-full items-end gap-px px-[2px]">
            {pillars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 ${pillarColor} transition-height duration-1000 ease-in-out`}
                style={{
                  // Animate height from 0% to its target value when isMounted is true.
                  height: isMounted ? `${h}%` : '0%',
                  // Stagger the animation delay to create a wave effect from the center out.
                  transitionDelay: `${Math.abs(i - Math.floor(pillars.length / 2)) * 60}ms`
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
