
"use client";

import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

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
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-3xl mx-auto px-4">
                <motion.div variants={itemVariants} className="text-center">
                     <div className="mx-auto w-fit mb-4 bg-primary/10 p-3 rounded-xl border border-primary/20">
                        <HelpCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                       Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
                       Find answers to common questions about Vnhax, our tools, and services. If you can't find your answer here, feel free to contact our support team.
                    </p>
                </motion.div>
                
                <motion.div variants={itemVariants} className="mt-12">
                     <Accordion type="single" collapsible className="w-full space-y-3">
                        {allFaqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b-0 rounded-lg bg-card transition-all duration-300 hover:bg-accent/50 data-[state=open]:bg-accent/50">
                            <AccordionTrigger className="text-left font-semibold text-base hover:no-underline px-6 py-4 text-foreground">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground pt-0 px-6">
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
