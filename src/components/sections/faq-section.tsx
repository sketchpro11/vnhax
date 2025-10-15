
"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { PenIcon } from "lucide-react";
import {
    Info,
    CreditCard,
    Tag,
    Settings,
    Sparkles,
    Package,
    ShieldCheck,
    Users
} from 'lucide-react';

const faqData = [
    { 
        category: "General Information",
        icon: Info,
        questions: [
            { question: "What is Vnhax and how does it work?", answer: "Vnhax is a suite of gaming optimization tools designed to enhance performance by tweaking system and network settings for lower latency and higher FPS, giving you a smoother gaming experience." },
            { question: "Is Vnhax compatible with PC, Android, and iOS devices?", answer: "Yes, we offer dedicated versions of Vnhax for PC, Android, and iOS to ensure optimal performance across all your devices." },
            { question: "Do I need an account to start using Vnhax?", answer: "Yes, an account is required to manage your subscriptions, access downloads, and receive support. Signing up is quick and easy." },
            { question: "How often does Vnhax receive updates?", answer: "We regularly update Vnhax to support new games, improve features, and patch security vulnerabilities. Updates are typically rolled out every few weeks." },
            { question: "Is Vnhax safe and secure for all users?", answer: "Absolutely. Our tools are designed with safety as a top priority. Vnhax does not modify core game files, which helps protect your gaming account from being flagged." },
            { question: "Does Vnhax affect gaming performance?", answer: "Yes, that's its primary purpose! Vnhax is designed to positively affect performance by reducing lag, increasing frame rates (FPS), and providing a more stable connection." },
            { question: "Can beginners use Vnhax easily?", answer: "Yes. Vnhax features a user-friendly interface with simple controls and presets, making it easy for beginners to get started with just a few clicks." },
            { question: "How can I stay updated with Vnhax news and features?", answer: "Subscribe to our newsletter, join our Discord and Telegram channels, or follow our blog to get the latest news, updates, and feature announcements." },
        ]
    },
    {
        category: "Purchasing and Payment",
        icon: CreditCard,
        questions: [
            { question: "How can I purchase Vnhax products?", answer: "You can purchase our products directly from our website. Simply choose your desired plan, proceed to checkout, and select your preferred payment method." },
            { question: "Does Vnhax accept international payments?", answer: "Yes, we accept payments from customers all over the world through our secure international payment gateway." },
            { question: "What payment methods are supported by Vnhax?", answer: "We support major credit cards (Visa, MasterCard, American Express), PayPal, and cryptocurrencies like Bitcoin (BTC) for your convenience." },
            { question: "Is 3D Secure Checkout available on the website?", answer: "Yes, our checkout process is 3D Secure enabled to provide an additional layer of security for all credit and debit card transactions." },
            { question: "Can I pay via BTC or local bank transfers?", answer: "Yes, we accept Bitcoin (BTC). For local bank transfers, please contact our customer support to check for availability in your region." },
            { question: "Is there any refund or cancellation policy?", answer: "Due to the digital nature of our products, we generally do not offer refunds. However, you can cancel your subscription at any time to prevent future charges." },
            { question: "How long does it take for payment confirmation?", answer: "Credit card and PayPal payments are typically confirmed instantly. Cryptocurrency payments may take a few minutes to an hour depending on network congestion." },
            { question: "What should I do if my payment fails?", answer: "If your payment fails, please double-check your payment details. If the issue persists, try a different payment method or contact our support team for assistance." },
        ]
    },
    {
        category: "Plans and Pricing",
        icon: Tag,
        questions: [
             { question: "What are the available Vnhax subscription plans?", answer: "We offer a variety of plans to fit every need, including one-day, weekly, monthly, and lifetime subscriptions. You can find details on our Pricing page." },
             { question: "Does Vnhax offer one-day, weekly, monthly, and lifetime options?", answer: "Yes, we provide flexible subscription durations, including daily, weekly, monthly, and lifetime plans to give you full control over your access." },
             { question: "Can I upgrade my plan later?", answer: "Yes, you can upgrade your subscription plan at any time directly from your account dashboard. The new plan's features will be available immediately." },
             { question: "Are there any discounts or promotions?", answer: "We frequently offer discounts and promotions, especially for yearly and lifetime plans. Check our website or subscribe to our newsletter to stay informed." },
             { question: "Is there a free trial available?", answer: "We offer a selection of free tools with basic optimization features. For our premium tools, you will need to purchase a subscription." },
             { question: "Do plan prices vary by product type?", answer: "Yes, prices may vary depending on the platform (PC, iOS, Android) and the specific features included in the product." },
             { question: "Will my plan renew automatically?", answer: "Monthly and weekly plans are set to auto-renew by default, but you can disable this feature at any time from your account settings." },
             { question: "Where can I compare all Vnhax plan options?", answer: "You can see a detailed comparison of all our plans and their features on our official pricing page." },
        ]
    },
    {
        category: "Setup and Configuration",
        icon: Settings,
        questions: [
            { question: "How do I install Vnhax on my device?", answer: "After purchase, you will receive a download link and a step-by-step installation guide. The process is simple and typically takes just a few minutes." },
            { question: "Does Vnhax require admin access or root?", answer: "Some of our advanced tools may require administrator (on PC) or root/jailbreak (on mobile) access for full functionality. We also offer no-root/no-admin versions." },
            { question: "What are the system requirements?", answer: "System requirements vary by product. Please check the specific product page for detailed information on supported operating systems and hardware." },
            { question: "How do I activate my license key?", answer: "You can activate your license key within the Vnhax application. Simply open the app, navigate to the activation screen, and enter the key you received via email." },
            { question: "Can I reinstall Vnhax if I change my device?", answer: "Yes, our licenses are tied to your account, not your device. You can log in and install Vnhax on a new device, but usage may be limited to one device at a time." },
            { question: "How do I troubleshoot setup errors?", answer: "If you encounter any setup errors, please consult our documentation for troubleshooting steps or contact our customer support for direct assistance." },
            { question: "Is there a guide for first-time users?", answer: "Yes, we provide a comprehensive quick-start guide and video tutorials to help first-time users set up and configure Vnhax correctly." },
            { question: "Does Vnhax support auto-updates?", answer: "Yes, the Vnhax application includes an auto-updater that will notify you when a new version is available and allow you to update with a single click." },
        ]
    },
    {
        category: "Call Management and Features",
        icon: Sparkles,
        questions: [
            { question: "What key features does Vnhax offer?", answer: "Vnhax offers features like FPS boost, lag reduction, network optimization, graphics enhancement, and an in-game overlay for performance monitoring." },
            { question: "Does Vnhax improve FPS and reduce lag?", answer: "Yes, our core features are specifically designed to optimize system resources and network traffic to increase FPS and reduce in-game lag." },
            { question: "Can Vnhax optimize graphics for games?", answer: "Yes, Vnhax includes tools that allow you to fine-tune graphics settings beyond what is available in the game, helping you find the perfect balance of quality and performance." },
            { question: "Is there an in-game overlay?", answer: "Yes, our PC version includes a customizable in-game overlay that can display real-time performance metrics like FPS, CPU usage, and network latency." },
            { question: "Does Vnhax include performance tracking?", answer: "The in-game overlay and our dashboard provide performance tracking features, allowing you to monitor your system's performance over time." },
            { question: "Can I customize Vnhax features per game?", answer: "Yes, you can create custom profiles for different games, allowing you to apply specific optimization settings for each title you play." },
            { question: "Does it support voice/chat enhancements?", answer: "While our primary focus is on game performance, some of our tools can help stabilize your connection, which may indirectly improve in-game voice chat quality." },
            { question: "How often are new features added?", answer: "We are constantly developing new features based on user feedback and industry trends. New features are typically rolled out every few months." },
        ]
    },
     {
        category: "Integrations and Compatibility",
        icon: Package,
        questions: [
            { question: "Which platforms and games are supported by Vnhax?", answer: "We support Windows PCs, Android (root and no-root), and iOS (jailbroken and non-jailbroken). Our tools are optimized for popular games like PUBG Mobile, with broader support for many other titles." },
            { question: "Can I use Vnhax with other performance tools?", answer: "We recommend using Vnhax as your primary optimization tool to avoid conflicts. Running multiple performance tools simultaneously can sometimes lead to instability." },
            { question: "Does it work on both Android and iOS?", answer: "Yes, we offer separate products specifically designed and optimized for both the Android and iOS platforms." },
            { question: "Is Vnhax compatible with all Windows versions?", answer: "Vnhax is compatible with Windows 10 and Windows 11. We do not officially support older versions like Windows 7 or 8." },
            { question: "Does it require internet connectivity?", answer: "An internet connection is required for initial activation, updates, and to validate your subscription. Some offline features may be available once activated." },
            { question: "Can I use Vnhax on multiple devices?", answer: "Our standard license permits use on one device at a time. Using a single license across multiple simultaneous devices is not permitted." },
            { question: "Does Vnhax conflict with antivirus software?", answer: "In rare cases, antivirus software may flag Vnhax as a false positive. We recommend adding Vnhax to your antivirus exclusion list to prevent any conflicts." },
            { question: "How do I check compatibility for a specific game?", answer: "Please check the product page for a list of officially supported games. For unsupported games, our general optimization features may still provide a benefit." },
        ]
    },
     {
        category: "Security and Privacy",
        icon: ShieldCheck,
        questions: [
            { question: "Does Vnhax collect personal information?", answer: "We collect minimal personal information required for account creation and payment processing. We do not monitor your in-game activity or personal files." },
            { question: "How does Vnhax protect user data?", answer: "We use industry-standard encryption and security protocols to protect all user data. Your privacy and security are our top priorities." },
            { question: "Is Vnhax legal to use worldwide?", answer: "Vnhax operates as a performance optimization tool. Its usage is legal in most countries. However, you should always check your local regulations and the game's terms of service." },
            { question: "Does it require my game login details?", answer: "No. Vnhax will never ask for your game account login credentials. Our tools work without needing access to your game account." },
            { question: "How can I report a security issue?", answer: "If you discover a security vulnerability, please report it to our support team immediately through our contact page. We take all security reports seriously." },
            { question: "Is payment information encrypted?", answer: "Yes, all payment transactions are handled by our PCI-compliant payment partners and are fully encrypted from end to end." },
            { question: "Does Vnhax follow data privacy laws (GDPR etc.)?", answer: "Yes, we are committed to complying with international data privacy laws, including GDPR. Please see our Privacy Policy for more details." },
            { question: "Can I delete my account and data?", answer: "Yes, you can request to have your account and all associated personal data deleted by contacting our customer support team." },
        ]
    },
     {
        category: "Customer Support and Resources",
        icon: Users,
        questions: [
            { question: "How can I contact Vnhax support?", answer: "You can contact our support team via the 'Contact Us' page on our website, or for more immediate assistance, join our official Discord or Telegram channels." },
            { question: "What is the average response time?", answer: "Our team strives to respond to all inquiries within 24 hours. Response times may be faster on our community channels like Discord." },
            { question: "Does Vnhax have a community or forum?", answer: "Yes, we have active communities on Discord and Telegram where you can chat with other users, share tips, and get help from community moderators." },
            { question: "Are there video tutorials available?", answer: "Yes, we provide video tutorials on our YouTube channel and website to guide you through the setup process and showcase key features." },
            { question: "Where can I read setup documentation?", answer: "Detailed setup documentation is available in our 'Docs' or 'Help' section on the website and is also included with your purchase confirmation email." },
            { question: "How can I report a bug or issue?", answer: "Bugs or issues can be reported directly to our support team or in the designated 'bug-reports' channel on our Discord server." },
            { question: "Does Vnhax offer 24/7 support?", answer: "While our official support team operates on a fixed schedule, our community channels on Discord and Telegram are active 24/7 with helpful moderators and experienced users." },
            { question: "How can I share feedback or suggest new features?", answer: "We love hearing from our users! You can share feedback or suggest new features in the 'suggestions' channel on our Discord server or by contacting our support team." },
        ]
    }
];

const SpeechBubbleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="64" height="64" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M62.0019 16.3335H16.3334V54.8335H34.6667V73.1668L62.0019 54.8335V16.3335Z" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M49.4166 35.5833H49.4323" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M41.9999 35.5833H42.0156" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34.5833 35.5833H34.599" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const InfoIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg {...props} width="50" height="50" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 55C43.8071 55 55 43.8071 55 30C55 16.1929 43.8071 5 30 5C16.1929 5 5 16.1929 5 30C5 43.8071 16.1929 55 30 55Z" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 40V27.5" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 20H30.025" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const QuestionMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} width="40" height="40" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27 49C39.1503 49 49 39.1503 49 27C49 14.8497 39.1503 5 27 5C14.8497 5 5 14.8497 5 27C5 39.1503 14.8497 49 27 49Z" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22.2251 22.425C22.6517 20.3342 23.9113 18.5135 25.6896 17.4321C27.4679 16.3507 29.5962 16.1264 31.6035 16.8201C33.6108 17.5138 35.3283 19.068 36.331 21.1218C37.3337 23.1756 37.5255 25.5652 36.8681 27.8C36.2107 30.0348 34.7571 31.9365 32.8122 33.1118C30.8672 34.2871 28.5779 34.6465 26.3501 34.125" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M27 41H27.0225" stroke="hsl(var(--foreground))" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const FaqSection = () => {
    const [activeCategory, setActiveCategory] = useState("General Information");
    const [openQuestion, setOpenQuestion] = useState(faqData[0].questions[0].question);
    
    const displayedQuestions = faqData.find(cat => cat.category === activeCategory)?.questions || [];

    const handleCategoryClick = (category: string) => {
        setActiveCategory(category);
        const firstQuestion = faqData.find(cat => cat.category === category)?.questions[0]?.question;
        setOpenQuestion(firstQuestion || "");
    };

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
            className="relative py-16 md:py-24"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
        >
            <div className="max-w-7xl mx-auto px-4">
                <Card className="p-8 sm:p-12 lg:p-16 rounded-2xl border-none shadow-none bg-transparent">

                    <div className="absolute top-8 left-16 opacity-50 dark:opacity-30 hidden lg:block">
                        <SpeechBubbleIcon className="transform -rotate-12" />
                    </div>
                    <div className="absolute top-12 right-12 opacity-50 dark:opacity-30 hidden lg:flex items-center gap-2">
                        <QuestionMarkIcon />
                        <InfoIcon />
                    </div>

                    <motion.div variants={itemVariants} className="text-center mb-12 relative z-10">
                        <div className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-2">
                            FAQs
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
                            <h3 className="text-sm font-semibold text-primary mb-4 px-4">Categories</h3>
                            <div className="space-y-2">
                                {faqData.map((category) => {
                                    const Icon = category.icon;
                                    const isActive = activeCategory === category.category;
                                    return (
                                        <button
                                            key={category.category}
                                            onClick={() => handleCategoryClick(category.category)}
                                            className="w-full text-left"
                                        >
                                            <Card className={`p-4 transition-all duration-300 group ${isActive ? 'bg-primary/10 border-primary/20' : 'bg-card hover:bg-muted/50'}`}>
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'}`}>
                                                        <Icon className="w-5 h-5" />
                                                    </div>
                                                    <span className={`font-semibold transition-colors duration-300 ${isActive ? 'text-primary' : 'text-foreground'}`}>
                                                        {category.category}
                                                    </span>
                                                </div>
                                            </Card>
                                        </button>
                                    );
                                })}
                            </div>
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
                                        className={`border transition-all duration-300 rounded-xl overflow-hidden ${openQuestion === faq.question ? 'border-primary/50 bg-primary/5' : 'border-border bg-card'}`}
                                    >
                                        <AccordionTrigger className="text-left font-semibold text-base hover:no-underline px-6 py-4 text-foreground group">
                                            <span className="flex-1 pr-4">{faq.question}</span>
                                            <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${openQuestion === faq.question ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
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

                             <Card className="mt-8 bg-muted/30 border-dashed p-6 rounded-xl">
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

    