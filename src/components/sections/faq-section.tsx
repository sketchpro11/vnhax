
"use client";

import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const allFaqs = [
    { question: "What is Vnhax?", answer: "Vnhax is a gaming website that helps players improve their game performance with safe tools, guides, and easy tips." },
    { question: "Is Vnhax safe for gamers?", answer: "Yes, Vnhax is completely safe. It does not harm your device or game account in any way." },
    { question: "Do I need to pay to use Vnhax?", answer: "Yes, Vnhax is a paid service. You can unlock premium tools and guides by subscribing to our plans." },
    { question: "Can I use Vnhax on mobile and PC?", answer: "Yes, Vnhax works on PC, iOS, and Android platforms for the best gaming experience." },
    { question: "Does Vnhax help to reduce lag in games?", answer: "Yes, Vnhax gives you simple settings and tips that help reduce lag and make your games run faster." },
    { question: "Does Vnhax need my game password?", answer: "No, never. Vnhax never asks for your password or personal information." },
    { question: "How often is Vnhax updated?", answer: "Vnhax is updated regularly with new gaming tips, tricks, and safe optimization guides." },
    { question: "Can Vnhax improve FPS in games?", answer: "Yes, Vnhax has guides that help increase FPS and make your gameplay smoother." }
];

const FaqSection = () => {

    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.5,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            },
        },
    };

    return (
        <motion.section 
            className="bg-background relative py-16 md:py-24"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
        >
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
                <motion.div variants={itemVariants} className="lg:col-span-1">
                    <div className="lg:sticky top-24">
                        <div className="mx-auto lg:mx-0 w-fit mb-4 bg-primary/10 p-3 rounded-2xl border border-primary/20">
                            <HelpCircle className="w-8 h-8 text-primary" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                           Need Answers?
                        </h2>
                        <p className="text-muted-foreground md:text-lg mb-8">
                           Find answers to common questions about Vnhax. If you can't find what you're looking for, feel free to reach out to our support team.
                        </p>
                        <Button variant="outline" className="group">
                            Contact Support <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </motion.div>
                
                <motion.div variants={itemVariants} className="lg:col-span-2">
                     <Accordion type="single" collapsible className="w-full space-y-4">
                        {allFaqs.map((faq, index) => (
                            <AccordionItem 
                                key={index} 
                                value={`item-${index}`} 
                                className="border rounded-xl bg-card transition-all duration-300 hover:border-primary/50 data-[state=open]:border-primary/50 overflow-hidden"
                            >
                                <AccordionTrigger className="text-left font-semibold text-base hover:no-underline px-6 py-4 text-foreground group">
                                    <span className="flex-1 pr-4">{faq.question}</span>
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45">
                                        <div className="w-4 h-4 relative">
                                            <div className="w-full h-0.5 bg-primary absolute top-1/2 -translate-y-1/2"></div>
                                            <div className="w-0.5 h-full bg-primary absolute left-1/2 -translate-x-1/2 transition-transform duration-300 group-data-[state=open]:rotate-90"></div>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground pt-0 px-6 pb-4">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default FaqSection;
