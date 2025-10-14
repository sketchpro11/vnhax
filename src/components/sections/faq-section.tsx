"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const allFaqs = [
    { question: "What is Vnhax?", answer: "Vnhax is a gaming website that helps players improve their game performance with safe tools, guides, and easy tips." },
    { question: "Is Vnhax safe for gamers?", answer: "Yes, Vnhax is completely safe. It does not harm your device or game account in any way." },
    { question: "Do I need to pay to use Vnhax?", answer: "Yes, Vnhax is a paid service. You can unlock premium tools and guides by subscribing to our plans." },
    { question: "Can I use Vnhax on mobile and PC?", answer: "Yes, Vnhax works on PC, iOS, and Android platforms for the best gaming experience." },
    { question: "Does Vnhax help to reduce lag in games?", answer: "Yes, Vnhax gives you simple settings and tips that help reduce lag and make your games run faster." },
    { question: "Does Vnhax need my game password?", answer: "No, never. Vnhax never asks for your password or personal information." },
    { question: "How often is Vnhax updated?", answer: "Vnhax is updated regularly with new gaming tips, tricks, and safe optimization guides." },
    { question: "Can Vnhax improve FPS in games?", answer: "Yes, Vnhax has guides that help increase FPS and make your gameplay smoother." },
    { question: "Is Vnhax legal to use?", answer: "Yes, Vnhax is legal and safe to use everywhere. It only shares clean and trusted information." },
    { question: "Can beginners use Vnhax easily?", answer: "Yes, Vnhax is very easy to understand. Even new gamers can follow the steps easily." },
    { question: "Does Vnhax work for online games?", answer: "Yes, it works safely for online games without breaking any game rules." },
    { question: "How can I contact Vnhax support?", answer: "You can use the contact page on the website to ask for help or send feedback." },
    { question: "Is my data safe on Vnhax?", answer: "Yes, Vnhax respects your privacy and never collects your personal data." },
    { question: "Does Vnhax help in game graphics?", answer: "Yes, it gives simple tips to improve game graphics and make them look better." },
    { question: "Can I share Vnhax with my friends?", answer: "No, sharing is not allowed directly. Each user must register through the Vnhax framework for proper access." },
    { question: "What kind of games does Vnhax support?", answer: "Vnhax supports many types of games like action, racing, battle royale, and adventure games." },
    { question: "Is registration required on Vnhax?", answer: "Yes, registration is required to use Vnhax tools and premium gaming features." },
    { question: "Does Vnhax support Android and iOS?", answer: "Yes, it works smoothly on both Android and iOS devices, as well as PC." },
    { question: "Can Vnhax make internet gaming faster?", answer: "Yes, Vnhax gives you network tips that help make your game connection more stable." },
    { question: "How can I stay updated about Vnhax?", answer: "You can bookmark the website or allow notifications for new gaming posts and updates." },
    { question: "Does Vnhax offer performance reports or stats?", answer: "Yes, Vnhax provides detailed performance reports so you can see your improvement after optimization." },
    { question: "Does Vnhax show game tutorials?", answer: "Yes, you can find many simple tutorials that help you play better." },
    { question: "Can I suggest new features for Vnhax?", answer: "Yes, you can share your ideas on the contact page and the team will review them." },
    { question: "Does Vnhax help in device performance?", answer: "Yes, it gives safe tips that make your device faster and games smoother." },
    { question: "How long does it take to use Vnhax tips?", answer: "Most Vnhax guides are very quick and take just a few minutes to use." },
    { question: "Does Vnhax support console gamers?", answer: "No, Vnhax is focused on PC, Android, and iOS platforms only." },
    { question: "Why should I use Vnhax?", answer: "Because it’s safe, professional, and made to give you the best gaming performance possible." },
    { question: "Can I trust Vnhax?", answer: "Yes, thousands of gamers trust Vnhax for safe and helpful gaming content." },
    { question: "Does Vnhax have ads?", answer: "No, Vnhax does not show any ads now. In the future, we plan to integrate Google AdSense safely." },
    { question: "Will Vnhax keep improving?", answer: "Yes, the team keeps updating Vnhax to make gaming better and faster for everyone." },
    { question: "Does Vnhax offer game-specific guides?", answer: "Yes, Vnhax provides guides for different games so you can apply the best settings for each title." },
    { question: "Can I access Vnhax without downloading anything?", answer: "Yes, you can use Vnhax directly through the website without downloading extra files or apps." }
];

export default function FaqSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current || cardsRef.current.length === 0) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    const STACK_CARD_COUNT = 8;
    const TOTAL_CARDS = cards.length;

    // Set initial positions for the stack
    gsap.set(cards, {
      transformOrigin: "center top",
    });

    const updateStack = (activeIndex: number) => {
        cards.forEach((card, i) => {
            const relativeIndex = (i - activeIndex + TOTAL_CARDS) % TOTAL_CARDS;
            
            if (relativeIndex < STACK_CARD_COUNT) {
                 gsap.to(card, {
                    y: relativeIndex * 20,
                    scale: 1 - relativeIndex * 0.04,
                    opacity: 1 - relativeIndex * 0.1,
                    zIndex: TOTAL_CARDS - relativeIndex,
                    display: 'block',
                    duration: 0.5,
                    ease: "power3.out"
                });
            } else {
                gsap.to(card, {
                    opacity: 0,
                    display: 'none',
                    duration: 0.5
                });
            }
        });
    };
    
    // Initialize the first view
    updateStack(0);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${TOTAL_CARDS * 250}`, // Adjust height for scroll duration
        pin: true,
        scrub: true,
      },
    });

    cards.forEach((card, index) => {
      // Add a transition for each card to move to the front
      timeline.to({}, { // Dummy animation to mark a point in time
        onUpdate: function() {
          const progress = this.progress();
          const currentCardIndex = Math.floor(progress * TOTAL_CARDS) % TOTAL_CARDS;
          updateStack(currentCardIndex);
        },
      }, `card-${index}`);
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };

  }, []);

  return (
    <section ref={containerRef} className="py-16 md:py-20 bg-background overflow-hidden relative" style={{ minHeight: '100vh' }}>
        <div className="max-w-4xl mx-auto px-4 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground md:text-lg">
                Find answers to common questions about Vnhax, our tools, and services.
            </p>
        </div>
        
        <div 
          className="relative w-full max-w-xl mx-auto h-[400px]"
          style={{ perspective: "1000px" }}
        >
          {allFaqs.map((faq, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="absolute w-full h-full"
            >
              <Card className="rounded-2xl shadow-md hover:shadow-lg bg-card w-full h-full flex flex-col p-6 transition-transform duration-300">
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </Card>
            </div>
          ))}
        </div>
    </section>
  );
}
