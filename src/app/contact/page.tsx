
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, Clock, Code, Tv } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const SparkleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M16 2L18.7321 13.2679L30 16L18.7321 18.7321L16 30L13.2679 18.7321L2 16L13.2679 13.2679L16 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
);

const ZapIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M21.6667 3.33331L5 23.3333H20L18.3333 36.6666L35 16.6666H20L21.6667 3.33331Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default function ContactPage() {
    return (
        <div className="relative bg-gray-50 dark:bg-black">
            <HomeHeader />
            <div className="relative pt-32 sm:pt-40 pb-16 md:pb-24">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Hero Section */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 p-8 md:p-12 rounded-3xl relative overflow-hidden text-center mb-12"
                    >
                        <div className="absolute top-4 left-4 opacity-50">
                           <SparkleIcon className="w-8 h-8 text-white/50" />
                        </div>
                        <div className="absolute bottom-4 right-4 opacity-50">
                            <ZapIcon className="w-10 h-10 text-white/50" />
                        </div>
                        <div className="relative z-10">
                            <div className="inline-block bg-white/80 dark:bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm text-muted-foreground mb-4">
                                <a href="/" className="hover:text-primary">Home</a> / <span className="text-foreground">Contact</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                                Lets Work Together
                            </h1>
                        </div>
                    </motion.div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        {/* Left Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="lg:col-span-2"
                        >
                            <Card className="p-6 md:p-8 rounded-2xl shadow-sm border-gray-200/80 dark:border-gray-800/50 bg-white dark:bg-card">
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground">Call us</h3>
                                            <p className="text-muted-foreground">(645) 325 - 2543</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground">Email</h3>
                                            <p className="text-muted-foreground">Domin@web.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground">Location</h3>
                                            <p className="text-muted-foreground">4093 Ascot Drive, Mansfield, IN 47374</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 rounded-xl overflow-hidden">
                                     <Image src="https://i.ibb.co/bJC2Ssg/Screenshot-2024-07-25-at-12-19-14-AM.png" alt="Map" width={600} height={400} layout="responsive" className="object-cover" />
                                </div>
                            </Card>
                        </motion.div>

                        {/* Right Side - Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="lg:col-span-3"
                        >
                            <Card className="p-6 md:p-8 rounded-2xl shadow-sm border-gray-200/80 dark:border-gray-800/50 bg-white dark:bg-card">
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                                            <Input id="name" placeholder="Arifbillah" className="bg-gray-100 dark:bg-black/50 border-transparent focus:ring-primary focus:bg-white dark:focus:bg-black" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                            <Input id="email" type="email" placeholder="Hey.arifbillah@gmail.com" className="bg-gray-100 dark:bg-black/50 border-transparent focus:ring-primary focus:bg-white dark:focus:bg-black" />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                                        <Input id="subject" placeholder="+625 2161 6526" className="bg-gray-100 dark:bg-black/50 border-transparent focus:ring-primary focus:bg-white dark:focus:bg-black" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label htmlFor="message" className="text-sm font-medium text-foreground">Leave us messages</label>
                                        <Textarea id="message" placeholder="AI Gen" className="min-h-[140px] bg-gray-100 dark:bg-black/50 border-transparent focus:ring-primary focus:bg-white dark:focus:bg-black" />
                                    </div>
                                    <div>
                                        <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity">
                                            Send Messages
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        </motion.div>
                    </div>

                     {/* Get in Touch Section */}
                    <div className="mt-20 md:mt-28 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Get In Touch</h2>
                        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
                            We're thrilled you're interested in learning more about our AI solutions. Whether you have questions.
                        </p>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <Card className="p-8 rounded-2xl shadow-sm border-gray-200/80 dark:border-gray-800/50 bg-white dark:bg-card text-center">
                                <div className="inline-block p-4 bg-primary/10 text-primary rounded-xl mb-4">
                                    <Clock className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground">Sales</h3>
                                <p className="mt-2 text-muted-foreground">
                                    Our sales team is ready to discuss your needs and how our AI solutions can help.
                                </p>
                            </Card>
                             <Card className="p-8 rounded-2xl shadow-sm border-gray-200/80 dark:border-gray-800/50 bg-white dark:bg-card text-center">
                                <div className="inline-block p-4 bg-primary/10 text-primary rounded-xl mb-4">
                                    <Code className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground">Development</h3>
                                <p className="mt-2 text-muted-foreground">
                                    Our sales team is ready to discuss your needs and how our AI solutions can help.
                                </p>
                            </Card>
                             <Card className="p-8 rounded-2xl shadow-sm border-gray-200/80 dark:border-gray-800/50 bg-white dark:bg-card text-center">
                                <div className="inline-block p-4 bg-primary/10 text-primary rounded-xl mb-4">
                                    <Tv className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-foreground">Media</h3>
                                <p className="mt-2 text-muted-foreground">
                                    Our sales team is ready to discuss your needs and how our AI solutions can help.
                                </p>
                            </Card>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
}

    