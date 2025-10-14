
"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const allFaqs = [
    {
        "question": "What is Vnhax?",
        "answer": "Vnhax is a gaming website that helps players improve their game performance with safe tools, guides, and easy tips."
    },
    {
        "question": "Is Vnhax safe for gamers?",
        "answer": "Yes, Vnhax is completely safe. It does not harm your device or game account in any way."
    },
    {
        "question": "Do I need to pay to use Vnhax?",
        "answer": "Yes, Vnhax is a paid service. You can unlock premium tools and guides by subscribing to our plans."
    },
    {
        "question": "Can I use Vnhax on mobile and PC?",
        "answer": "Yes, Vnhax works on PC, iOS, and Android platforms for the best gaming experience."
    },
    {
        "question": "Does Vnhax help to reduce lag in games?",
        "answer": "Yes, Vnhax gives you simple settings and tips that help reduce lag and make your games run faster."
    },
    {
        "question": "Does Vnhax need my game password?",
        "answer": "No, never. Vnhax never asks for your password or personal information."
    },
    {
        "question": "How often is Vnhax updated?",
        "answer": "Vnhax is updated regularly with new gaming tips, tricks, and safe optimization guides."
    },
    {
        "question": "Can Vnhax improve FPS in games?",
        "answer": "Yes, Vnhax has guides that help increase FPS and make your gameplay smoother."
    },
    {
        "question": "Is Vnhax legal to use?",
        "answer": "Yes, Vnhax is legal and safe to use everywhere. It only shares clean and trusted information."
    },
    {
        "question": "Can beginners use Vnhax easily?",
        "answer": "Yes, Vnhax is very easy to understand. Even new gamers can follow the steps easily."
    },
    {
        "question": "Does Vnhax work for online games?",
        "answer": "Yes, it works safely for online games without breaking any game rules."
    },
    {
        "question": "How can I contact Vnhax support?",
        "answer": "You can use the contact page on the website to ask for help or send feedback."
    },
    {
        "question": "Is my data safe on Vnhax?",
        "answer": "Yes, Vnhax respects your privacy and never collects your personal data."
    },
    {
        "question": "Does Vnhax help in game graphics?",
        "answer": "Yes, it gives simple tips to improve game graphics and make them look better."
    },
    {
        "question": "Can I share Vnhax with my friends?",
        "answer": "No, sharing is not allowed directly. Each user must register through the Vnhax framework for proper access."
    },
    {
        "question": "What kind of games does Vnhax support?",
        "answer": "Vnhax supports many types of games like action, racing, battle royale, and adventure games."
    },
    {
        "question": "Is registration required on Vnhax?",
        "answer": "Yes, registration is required to use Vnhax tools and premium gaming features."
    },
    {
        "question": "Does Vnhax support Android and iOS?",
        "answer": "Yes, it works smoothly on both Android and iOS devices, as well as PC."
    },
    {
        "question": "Can Vnhax make internet gaming faster?",
        "answer": "Yes, Vnhax gives you network tips that help make your game connection more stable."
    },
    {
        "question": "How can I stay updated about Vnhax?",
        "answer": "You can bookmark the website or allow notifications for new gaming posts and updates."
    },
    {
        "question": "Does Vnhax offer performance reports or stats?",
        "answer": "Yes, Vnhax provides detailed performance reports so you can see your improvement after optimization."
    },
    {
        "question": "Does Vnhax show game tutorials?",
        "answer": "Yes, you can find many simple tutorials that help you play better."
    },
    {
        "question": "Can I suggest new features for Vnhax?",
        "answer": "Yes, you can share your ideas on the contact page and the team will review them."
    },
    {
        "question": "Does Vnhax help in device performance?",
        "answer": "Yes, it gives safe tips that make your device faster and games smoother."
    },
    {
        "question": "How long does it take to use Vnhax tips?",
        "answer": "Most Vnhax guides are very quick and take just a few minutes to use."
    },
    {
        "question": "Does Vnhax support console gamers?",
        "answer": "No, Vnhax is focused on PC, Android, and iOS platforms only."
    },
    {
        "question": "Why should I use Vnhax?",
        "answer": "Because it’s safe, professional, and made to give you the best gaming performance possible."
    },
    {
        "question": "Can I trust Vnhax?",
        "answer": "Yes, thousands of gamers trust Vnhax for safe and helpful gaming content."
    },
    {
        "question": "Does Vnhax have ads?",
        "answer": "No, Vnhax does not show any ads now. In the future, we plan to integrate Google AdSense safely."
    },
    {
        "question": "Will Vnhax keep improving?",
        "answer": "Yes, the team keeps updating Vnhax to make gaming better and faster for everyone."
    },
    {
        "question": "Does Vnhax offer game-specific guides?",
        "answer": "Yes, Vnhax provides guides for different games so you can apply the best settings for each title."
    },
    {
        "question": "Can I access Vnhax without downloading anything?",
        "answer": "Yes, you can use Vnhax directly through the website without downloading extra files or apps."
    }
];

const BATCH_SIZE = 8;
const TOTAL_BATCHES = Math.ceil(allFaqs.length / BATCH_SIZE);

gsap.registerPlugin(ScrollTrigger);

export default function FaqSection() {
  const [currentBatchIndex, setCurrentBatchIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  const visibleFaqs = allFaqs.slice(
    currentBatchIndex * BATCH_SIZE,
    (currentBatchIndex + 1) * BATCH_SIZE
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    itemsRef.current = [];

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "bottom bottom", // When the bottom of the container hits the bottom of the viewport
      onEnter: () => {
        // Increment batch index when scrolling down past the section
        setCurrentBatchIndex(prevIndex => {
          if (prevIndex < TOTAL_BATCHES - 1) {
            return prevIndex + 1;
          }
          trigger.disable(); // Disable trigger after the last batch
          return prevIndex;
        });
      },
      onLeaveBack: () => {
        // Decrement batch index when scrolling back up
        setCurrentBatchIndex(prevIndex => {
           if (prevIndex > 0) {
             return prevIndex - 1;
           }
           return prevIndex;
        });
        // Re-enable the trigger if it was disabled
        if (!trigger.enabled) {
            trigger.enable();
        }
      }
    });

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    // Animate new items entering
    gsap.fromTo(itemsRef.current, 
        { y: 50, opacity: 0 },
        { 
            y: 0, 
            opacity: 1, 
            duration: 0.8, 
            stagger: 0.1, 
            ease: 'power3.out'
        }
    );
  }, [currentBatchIndex]);

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground md:text-lg mb-12">
          Find answers to common questions about Vnhax, our tools, and services.
        </p>
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleFaqs.map((faq, index) => (
            <div
              key={`${currentBatchIndex}-${faq.question}`} // Use a key that changes with the batch
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="faq-card"
            >
              <Card className="text-left h-full rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 bg-card">
                 <Accordion type="single" collapsible>
                    <AccordionItem value={faq.question} className="border-b-0 p-4">
                      <AccordionTrigger className="p-0 hover:no-underline">
                        <CardTitle className="text-base font-semibold">{faq.question}</CardTitle>
                      </AccordionTrigger>
                      <AccordionContent className="pt-4 pb-0">
                        <CardDescription className="text-sm">{faq.answer}</CardDescription>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

