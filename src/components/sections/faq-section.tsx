"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const faqData = [
    { 
        category: "General Information",
        questions: [
            { question: "What is Vnhax?", answer: "Vnhax is a suite of gaming optimization tools designed to enhance performance, reduce lag, and improve gameplay on PC, iOS, and Android devices." },
            { question: "Is Vnhax safe to use?", answer: "Yes, all our tools are designed with safety as a priority. They optimize game performance without modifying core game files, ensuring your account's safety." },
            { question: "How does Vnhax improve gaming performance?", answer: "Our tools analyze your system and apply safe optimizations to your device's OS and network settings to free up resources, reduce latency, and increase FPS for a smoother gaming experience." },
            { question: "Can I use Vnhax for any game?", answer: "Vnhax is optimized for popular titles like PUBG Mobile, but its general performance enhancements can benefit a wide variety of games on supported platforms." },
        ]
    },
    {
        category: "Purchasing and Payment",
        questions: [
            { question: "What payment methods do you accept?", answer: "We accept all major credit cards, PayPal, and various other digital payment methods depending on your region." },
            { question: "Is my payment information secure?", answer: "Absolutely. All transactions are processed through a secure, PCI-compliant payment gateway. We do not store your credit card information on our servers." },
        ]
    },
    {
        category: "Plans and Pricing",
        questions: [
             { question: "Do you offer a free trial?", answer: "We offer a selection of free tools with basic optimization features. For our premium, advanced features, you will need to subscribe to one of our paid plans." },
             { question: "Can I upgrade or downgrade my plan?", answer: "Yes, you can change your subscription plan at any time through your account dashboard. The changes will be prorated." },
        ]
    }
];

const allFaqs = faqData.flatMap(cat => cat.questions);
const categories = faqData.map(cat => cat.category);

const SpeechBubbleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="64" height="64" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M62.0019 16.3335H16.3334V54.8335H34.6667V73.1668L62.0019 54.8335V16.3335Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M49.4166 35.5833H49.4323" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M41.9999 35.5833H42.0156" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34.5833 35.5833H34.599" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const InfoIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg {...props} width="50" height="50" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 55C43.8071 55 55 43.8071 55 30C55 16.1929 43.8071 5 30 5C16.1929 5 5 16.1929 5 30C5 43.8071 16.1929 55 30 55Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 40V27.5" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 20H30.025" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const QuestionMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="40" height="40" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27 49C39.1503 49 49 39.1503 49 27C49 14.8497 39.1503 5 27 5C14.8497 5 5 14.8497 5 27C5 39.1503 14.8497 49 27 49Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.2251 22.425C22.6517 20.3342 23.9113 18.5135 25.6896 17.4321C27.4679 16.3507 29.5962 16.1264 31.6035 16.8201C33.6108 17.5138 35.3283 19.068 36.331 21.1218C37.3337 23.1756 37.5255 25.5652 36.8681 27.8C36.2107 30.0348 34.7571 31.9365 32.8122 33.1118C30.8672 34.2871 28.5779 34.6465 26.3501 34.125" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 41H27.0225" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4L18.12 11.88L26 14L18.12 16.12L16 24L13.88 16.12L6 14L13.88 11.88L16 4Z" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 8L29.06 12.94L34 14L29.06 15.06L28 20L26.94 15.06L22 14L26.94 12.94L28 8Z" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const PenIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 4H6C5.46957 4 4.96086 4.21071 4.58579 4.58579C4.21071 4.96086 4 5.46957 4 6V26C4 26.5304 4.21071 27.0391 4.58579 27.4142C4.96086 27.7893 5.46957 28 6 28H26C26.5304 28 27.0391 27.7893 27.4142 27.4142C27.7893 27.0391 28 26.5304 28 26V18" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25 5L17 13" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 3L29 5L19 15L17 13L27 3Z" fill="white" stroke="#4A5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const FaqSection = () => {
    const [activeCategory, setActiveCategory] = useState("General Information");
    const [openQuestion, setOpenQuestion] = useState(faqData[0].questions[0].question);
    
    const displayedQuestions = faqData.find(cat => cat.category === activeCategory)?.questions || [];

    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.5,
                staggerChildren: 0.1,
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
            <div className="max-w-7xl mx-auto px-4">
                <Card className="p-8 sm:p-12 lg:p-16 rounded-2xl border shadow-sm relative overflow-hidden">

                    <div className="absolute top-8 left-16 opacity-50 dark:opacity-30">
                        <SpeechBubbleIcon className="transform -rotate-12" />
                    </div>
                    <div className="absolute top-12 right-12 opacity-50 dark:opacity-30 flex items-center gap-2">
                        <QuestionMarkIcon />
                        <InfoIcon />
                    </div>
                     <div className="absolute bottom-8 right-8 opacity-50 dark:opacity-30">
                        <SparklesIcon />
                    </div>

                    <motion.div variants={itemVariants} className="text-center mb-12 relative z-10">
                        <div className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                            Fill Every Call with Joy
                        </div>
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
                           Frequently Asked Questions
                        </h2>
                        <p className="text-muted-foreground md:text-lg mt-2 max-w-2xl mx-auto">
                           Find answers to common questions about Vnhax and how it can benefit your gaming experience.
                        </p>
                    </motion.div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-16 relative z-10">
                        <motion.div variants={itemVariants} className="lg:col-span-4 mb-10 lg:mb-0">
                            <h3 className="text-sm font-semibold text-blue-600 mb-4">Categories</h3>
                            <ul className="space-y-1">
                                {categories.map(category => (
                                    <li key={category}>
                                        <button 
                                            onClick={() => setActiveCategory(category)}
                                            className="w-full text-left"
                                        >
                                            <div className="flex items-center">
                                                <div className={`w-1 h-6 mr-3 rounded-full transition-all duration-300 ${activeCategory === category ? 'bg-blue-600' : 'bg-transparent'}`}></div>
                                                <span className={`transition-colors duration-300 ${activeCategory === category ? 'text-blue-600 font-semibold' : 'text-muted-foreground hover:text-foreground'}`}>
                                                    {category}
                                                </span>
                                            </div>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        
                        <motion.div variants={itemVariants} className="lg:col-span-8">
                            <Accordion 
                                type="single" 
                                collapsible 
                                className="w-full space-y-4"
                                value={openQuestion}
                                onValueChange={setOpenQuestion}
                            >
                                {displayedQuestions.map((faq, index) => (
                                    <AccordionItem 
                                        key={index} 
                                        value={faq.question}
                                        className={`bg-card transition-all duration-300 rounded-xl overflow-hidden ${openQuestion === faq.question ? 'border-blue-300 dark:border-blue-700 border-2' : 'border border-border'}`}
                                    >
                                        <AccordionTrigger className="text-left font-semibold text-base hover:no-underline px-6 py-4 text-foreground group">
                                            <span className="flex-1 pr-4">{faq.question}</span>
                                            <div className="w-6 h-6 rounded-md bg-transparent flex items-center justify-center flex-shrink-0 transition-transform duration-300">
                                                {openQuestion === faq.question ? (
                                                    <svg width="16" height="16" viewBox="0 0 16 2" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                ) : (
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                )}
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground pt-0 px-6 pb-4">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>

                             <Card className="mt-8 bg-muted/50 border-dashed p-6 rounded-xl">
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                                            <PenIcon />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Still have a question?</h4>
                                            <p className="text-sm text-muted-foreground">If you didn't find your answer, feel free to reach out.</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="bg-background shadow-sm flex-shrink-0">Contact us</Button>
                                </div>
                            </Card>
                        </motion.div>
                    </div>
                </Card>
            </div>
        </motion.section>
    );
};

export default FaqSection;
