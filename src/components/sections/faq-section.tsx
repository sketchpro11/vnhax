
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";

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

const BATCH_SIZE = 8;

export default function FaqSection() {
  const [visibleFaqs, setVisibleFaqs] = useState(
    allFaqs.slice(0, BATCH_SIZE)
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const loadMoreFaqs = useCallback(() => {
    setVisibleFaqs((prev) => {
      const currentLength = prev.length;
      if (currentLength >= allFaqs.length) {
        return prev;
      }
      const nextBatch = allFaqs.slice(
        currentLength,
        currentLength + BATCH_SIZE
      );
      return [...prev, ...nextBatch];
    });
  }, []);

  useEffect(() => {
    const main = containerRef.current;
    if (!main) return;

    const trigger = ScrollTrigger.create({
      trigger: main,
      start: "top 80%", 
      onEnter: () => {
         // Animate cards on first view
         gsap.utils.toArray<HTMLElement>(".faq-card").forEach((card, i) => {
            gsap.fromTo(card, 
              { opacity: 0, y: 50 }, 
              { opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: "power3.out" }
            );
         });
      },
      onUpdate: (self) => {
        if (self.progress > 0.8 && visibleFaqs.length < allFaqs.length) {
          loadMoreFaqs();
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [loadMoreFaqs, visibleFaqs.length]);


  return (
    <section ref={containerRef} className="py-16 md:py-20 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground md:text-lg mb-12">
          Find answers to common questions about Vnhax, our tools, and services.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleFaqs.map((faq, index) => (
             <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: (index % BATCH_SIZE) * 0.1, ease: "power3.out" }}
             >
                <Card
                  className="faq-card text-left h-fit rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 bg-card"
                >
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value={`item-${index}`} className="border-b-0">
                      <AccordionTrigger className="p-4 text-base font-semibold text-left hover:no-underline">
                         <VerticalCutReveal splitBy="words" staggerDuration={0.05}>
                            {faq.question}
                         </VerticalCutReveal>
                      </AccordionTrigger>
                      <AccordionContent className="px-4 pb-4">
                        <p className="text-sm text-muted-foreground">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </Card>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
