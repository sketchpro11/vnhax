
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from 'framer-motion';
import { useRef } from "react";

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
    }
];

const FaqItem = ({ question, answer, i }: { question: string; answer: string; i: number; }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            className="w-full h-full"
        >
            <Card className="w-full h-full bg-card hover:bg-accent transition-all duration-300 group hover:shadow-lg">
                <CardContent className="p-0">
                    <Accordion type="single" collapsible>
                        <AccordionItem value={`item-${i}`} className="border-b-0">
                            <AccordionTrigger className="p-6 text-left font-medium text-base">
                                {question}
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6 pt-0 text-muted-foreground">
                                {answer}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </motion.div>
    );
};


export default function FaqSection() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.2 });
    
    const initialFAQs = faqData.slice(0, 8);
    
    return (
        <section className="py-16 md:py-20" ref={containerRef}>
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground md:text-lg mt-4 max-w-2xl mx-auto">
                        Find answers to the most common questions about our services and platform.
                    </p>
                </div>
                
                <div className="relative">
                    <div className="grid md:grid-cols-2 gap-4">
                        {initialFAQs.map((faq, i) => (
                             <Card key={`bg-${i}`} className="bg-card">
                                <CardContent className="p-0">
                                    <Accordion type="single" collapsible>
                                        <AccordionItem value={`item-bg-${i}`} className="border-b-0">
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
                        ))}
                    </div>

                    {isInView && (
                        <div className="absolute inset-0 grid md:grid-cols-2 gap-4">
                            {faqData.map((faq, i) => (
                                <FaqItem key={`faq-${i}`} question={faq.question} answer={faq.answer} i={i} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
