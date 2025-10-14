
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from "react";

const faqData = [
    {
        question: "What is Vnhax?",
        answer: "Vnhax is a gaming website that helps players improve their game performance with safe tools, guides, and easy tips."
    },
    {
        question: "Is Vnhax safe for gamers?",
        answer: "Yes, Vnhax is completely safe. It does not harm your device or game account in any way."
    },
    {
        question: "Do I need to pay to use Vnhax?",
        answer: "Yes, Vnhax is a paid service. You can unlock premium tools and guides by subscribing to our plans."
    },
    {
        question: "Can I use Vnhax on mobile and PC?",
        answer: "Yes, Vnhax works on PC, iOS, and Android platforms for the best gaming experience."
    },
    {
        question: "Does Vnhax help to reduce lag in games?",
        answer: "Yes, Vnhax gives you simple settings and tips that help reduce lag and make your games run faster."
    },
    {
        question: "Does Vnhax need my game password?",
        answer: "No, never. Vnhax never asks for your password or personal information."
    },
    {
        question: "How often is Vnhax updated?",
        answer: "Vnhax is updated regularly with new gaming tips, tricks, and safe optimization guides."
    },
    {
        question: "Can Vnhax improve FPS in games?",
        answer: "Yes, Vnhax has guides that help increase FPS and make your gameplay smoother."
    },
    {
        question: "Is Vnhax legal to use?",
        answer: "Yes, Vnhax is legal and safe to use everywhere. It only shares clean and trusted information."
    },
    {
        question: "Can beginners use Vnhax easily?",
        answer: "Yes, Vnhax is very easy to understand. Even new gamers can follow the steps easily."
    },
    {
        question: "Does Vnhax work for online games?",
        answer: "Yes, it works safely for online games without breaking any game rules."
    },
    {
        question: "How can I contact Vnhax support?",
        answer: "You can use the contact page on the website to ask for help or send feedback."
    },
    {
        question: "Is my data safe on Vnhax?",
        answer: "Yes, Vnhax respects your privacy and never collects your personal data."
    },
    {
        question: "Does Vnhax help in game graphics?",
        answer: "Yes, it gives simple tips to improve game graphics and make them look better."
    },
    {
        question: "Can I share Vnhax with my friends?",
        answer: "No, sharing is not allowed directly. Each user must register through the Vnhax framework for proper access."
    },
    {
        question: "What kind of games does Vnhax support?",
        answer: "Vnhax supports many types of games like action, racing, battle royale, and adventure games."
    },
    {
        question: "Is registration required on Vnhax?",
        answer: "Yes, registration is required to use Vnhax tools and premium gaming features."
    },
    {
        question: "Does Vnhax support Android and iOS?",
        answer: "Yes, it works smoothly on both Android and iOS devices, as well as PC."
    },
    {
        question: "Can Vnhax make internet gaming faster?",
        answer: "Yes, Vnhax gives you network tips that help make your game connection more stable."
    },
    {
        question: "How can I stay updated about Vnhax?",
        answer: "You can bookmark the website or allow notifications for new gaming posts and updates."
    },
    {
        question: "Does Vnhax offer performance reports or stats?",
        answer: "Yes, Vnhax provides detailed performance reports so you can see your improvement after optimization."
    },
    {
        question: "Does Vnhax show game tutorials?",
        answer: "Yes, you can find many simple tutorials that help you play better."
    },
    {
        question: "Can I suggest new features for Vnhax?",
        answer: "Yes, you can share your ideas on the contact page and the team will review them."
    },
    {
        question: "Does Vnhax help in device performance?",
        answer: "Yes, it gives safe tips that make your device faster and games smoother."
    },
    {
        question: "How long does it take to use Vnhax tips?",
        answer: "Most Vnhax guides are very quick and take just a few minutes to use."
    },
    {
        question: "Does Vnhax support console gamers?",
        answer: "No, Vnhax is focused on PC, Android, and iOS platforms only."
    },
    {
        question: "Why should I use Vnhax?",
        answer: "Because it’s safe, professional, and made to give you the best gaming performance possible."
    },
    {
        question: "Can I trust Vnhax?",
        answer: "Yes, thousands of gamers trust Vnhax for safe and helpful gaming content."
    },
    {
        question: "Does Vnhax have ads?",
        answer: "No, Vnhax does not show any ads now. In the future, we plan to integrate Google AdSense safely."
    },
    {
        question: "Will Vnhax keep improving?",
        answer: "Yes, the team keeps updating Vnhax to make gaming better and faster for everyone."
    },
    {
        question: "Does Vnhax offer game-specific guides?",
        answer: "Yes, Vnhax provides guides for different games so you can apply the best settings for each title."
    },
    {
        question: "Can I access Vnhax without downloading anything?",
        answer: "Yes, you can use Vnhax directly through the website without downloading extra files or apps."
    }
];

const ITEMS_PER_LOAD = 8;

export default function FaqSection() {
    const [visibleFaqs, setVisibleFaqs] = useState(faqData.slice(0, ITEMS_PER_LOAD));
    const [page, setPage] = useState(1);
    const loadMoreRef = useRef(null);
    const inView = useInView(loadMoreRef, { once: true, margin: "200px" });

    useEffect(() => {
        if (inView && visibleFaqs.length < faqData.length) {
            const nextPage = page + 1;
            const nextFaqs = faqData.slice(0, nextPage * ITEMS_PER_LOAD);
            setVisibleFaqs(nextFaqs);
            setPage(nextPage);
        }
    }, [inView, page, visibleFaqs.length]);

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: (i % ITEMS_PER_LOAD) * 0.1,
                duration: 0.5,
                ease: "easeInOut",
            },
        }),
    };

    return (
        <section className="py-16 md:py-20">
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground md:text-lg mt-4 max-w-2xl mx-auto">
                        Find answers to the most common questions about our services and platform.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                    {visibleFaqs.map((faq, i) => (
                        <motion.div
                            key={`faq-${i}`}
                            custom={i}
                            initial="hidden"
                            animate="visible"
                            variants={cardVariants}
                        >
                            <Card className="w-full h-full bg-card hover:bg-accent transition-all duration-300 group hover:shadow-lg">
                                <CardContent className="p-0">
                                    <Accordion type="single" collapsible>
                                        <AccordionItem value={`item-${i}`} className="border-b-0">
                                            <AccordionTrigger className="p-6 text-left font-medium text-base">
                                                {faq.question}
                                            </AccordionTrigger>
                                            <AccordionContent className="px-6 pb-6 pt-0 text-muted-foreground">
                                                {faq.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
                {visibleFaqs.length < faqData.length && <div ref={loadMoreRef} />}
            </div>
        </section>
    );
}
