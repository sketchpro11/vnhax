
'use client';

import { useState } from "react";
import confetti from 'canvas-confetti';
import Link from "next/link";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export function CelebrationButton() {
  const [buttonText, setButtonText] = useState("Click To Cheers");
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleCelebrate = () => {
    // Celebration ko start karein
    setIsCelebrating(true);
    const duration = 3 * 1000; // 3 seconds
    const end = Date.now() + duration;
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];

    const frame = () => {
      // Agar waqt khatam ho gaya hai to animation rokein
      if (Date.now() > end) {
        setButtonText("Join Discord");
        setIsCelebrating(false);
        return;
      }

      // Confetti effect
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });

      // Agla frame request karein
      requestAnimationFrame(frame);
    };

    // Animation shuru karein
    frame();
  };

  if (buttonText === "Join Discord") {
    return (
        <Link href="https://discord.gg/PwbEZ7wa3v" target="_blank" rel="noopener noreferrer" className="w-full">
            <LiquidGlass className="w-full rounded-lg bg-primary hover-shimmer-button">
                <div className="flex items-center justify-center gap-4 !py-4 px-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256" fill="white"><g fill="white"><path d="m235.21 185.59l-67 29.7a8.15 8.15 0 0 1-11-4.56L147 183.06a190.5 190.5 0 0 1-19 .94a190.5 190.5 0 0 1-19-.94l-10.25 27.67a8.15 8.15 0 0 1-11 4.56l-67-29.7a8 8 0 0 1-4.55-9.24L45.77 60a8.08 8.08 0 0 1 6.54-6l36.06-5.92a8.1 8.1 0 0 1 9.21 6l5 19.63a192.32 192.32 0 0 1 50.88 0l5-19.63a8.1 8.1 0 0 1 9.21-6L203.69 54a8.08 8.08 0 0 1 6.54 6l29.53 116.37a8 8 0 0 1-4.55 9.22Z" opacity=".2"/><path d="M104 140a12 12 0 1 1-12-12a12 12 0 0 1 12 12Zm60-12a12 12 0 1 0 12 12a12 12 0 0 0-12-12Zm74.45 64.9l-67 29.71a16.17 16.17 0 0 1-21.71-9.1l-8.11-22q-6.72.45-13.63.46t-13.63-.46l-8.11 22a16.18 16.18 0 0 1-21.71 9.1l-67-29.71a15.94 15.94 0 0 1-9.06-18.51L38 58a16.08 16.08 0 0 1 13-11.87l36.06-5.92a16.21 16.21 0 0 1 18.26 11.88l3.26 12.83Q118.11 64 128 64t19.4.92l3.26-12.83a16.22 16.22 0 0 1 18.26-11.88L205 46.13A16.08 16.08 0 0 1 218 58l29.53 116.38a15.94 15.94 0 0 1-9.08 18.52ZM232 178.28L202.47 62h-.08l-36.06-6a.17.17 0 0 0-.17 0l-2.83 11.14c5 .94 10 2.06 14.83 3.42A8 8 0 0 1 176 86.31a8.09 8.09 0 0 1-2.16-.3A172.25 172.25 0 0 0 128 80a172.25 172.25 0 0 0-45.84 6a8 8 0 1 1-4.32-15.4c4.82-1.36 9.78-2.48 14.82-3.42L89.83 56a.21.21 0 0 0-.12 0l-36.1 5.92a.24.24 0 0 0-.09 0L24 178.33L91 208a.21.21 0 0 0 .22 0L98 189.72a173.2 173.2 0 0 1-20.14-4.32a8 8 0 0 1 4.3-15.4a171.85 171.85 0 0 0 45.84 6a171.85 171.85 0 0 0 45.84-6a8 8 0 0 1 4.32 15.41a173.2 173.2 0 0 1-20.16 4.31l6.75 18.28a.22.22 0 0 0 .21 0Z"/></g></svg>
                    <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-white">
                        {buttonText}
                    </span>
                </div>
            </LiquidGlass>
        </Link>
    );
  }

  return (
    <button className="w-full" onClick={handleCelebrate} disabled={isCelebrating}>
         <LiquidGlass className="w-full rounded-lg bg-primary hover-shimmer-button">
            <div className="flex items-center justify-center gap-2 !py-4 px-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m12 12.9l-2.13 2.09c-.56.56-.87 1.29-.87 2.07C9 18.68 10.35 20 12 20s3-1.32 3-2.94c0-.78-.31-1.52-.87-2.07z" /><path fill="currentColor" d="m16 6l-.44.55C14.38 8.02 12 7.19 12 5.3V2S4 6 4 13c0 2.92 1.56 5.47 3.89 6.86c-.56-.79-.89-1.76-.89-2.8c0-1.32.52-2.56 1.47-3.5L12 10.1l3.53 3.47c.95.93 1.47 2.17 1.47 3.5c0 1.02-.31 1.96-.85 2.75c1.89-1.15 3.29-3.06 3.71-5.3c.66-3.55-1.07-6.9-3.86-8.52" opacity=".4"/></svg>
                <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-white">
                     {isCelebrating ? 'Celebrating...' : buttonText}
                </span>
            </div>
        </LiquidGlass>
    </button>
  );
}
