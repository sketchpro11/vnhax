
"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import VerticalCutReveal from "@/components/ui/vertical-cut-reveal";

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

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: 0.6,
                ease: [0.4, 0.0, 0.2, 1],
            },
        },
    };

    return (
        <section className="bg-background relative py-16 md:py-24">
            <div className="max-w-4xl mx-auto px-4 text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                    <VerticalCutReveal splitBy="words" staggerDuration={0.05} containerClassName="justify-center">
                        Frequently Asked Questions
                    </VerticalCutReveal>
                </h2>
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-muted-foreground md:text-lg"
                >
                    Find answers to common questions about Vnhax, our tools, and services.
                </motion.p>
            </div>
            
            <motion.div
                className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                {allFaqs.map((faq, index) => (
                    <motion.div key={index} variants={cardVariants}>
                        <Card className="bg-card p-6 rounded-xl h-full shadow-sm hover:shadow-md transition-shadow duration-300">
                            <h3 className="text-base font-semibold mb-2 text-foreground text-left">{faq.question}</h3>
                            <p className="text-muted-foreground text-sm text-left">{faq.answer}</p>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default FaqSection;
