
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, Twitter, Instagram, Facebook } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ContactPage() {
    return (
        <div className="relative dark:bg-black bg-white">
            <div className="absolute inset-0 -z-10 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>
            <div className="pointer-events-none absolute inset-0 -z-10 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)]">
                <svg
                    width="1512"
                    height="1714"
                    viewBox="0 0 1512 1714"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2 "
                >
                    <g clipPath="url(#clip0_143_13)">
                        <g filter="url(#filter0_f_143_13)">
                            <path
                                d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                                fill="white"
                                fillOpacity="0.15"
                            ></path>
                        </g>
                    </g>
                    <defs>
                        <filter
                            id="filter0_f_143_13"
                            x="-595.645"
                            y="38"
                            width="1902.26"
                            height="1213.13"
                            filterUnits="userSpaceOnUse"
                            colorInterpolationFilters="sRGB"
                        >
                            <feFlood
                                floodOpacity="0"
                                result="BackgroundImageFix"
                            ></feFlood>
                            <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                            ></feBlend>
                            <feGaussianBlur
                                stdDeviation="64"
                                result="effect1_foregroundBlur_143_13"
                            ></feGaussianBlur>
                        </filter>
                        <clipPath id="clip0_143_13">
                            <rect width="1512" height="1714" fill="white"></rect>
                        </clipPath>
                    </defs>
                </svg>
            </div>
            <HomeHeader />
            <div className="relative">
                <section className="py-24 pt-36 sm:py-32 sm:pt-48">
                    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-center"
                        >
                            <h2 className="text-foreground max-w-3xl mx-auto text-balance text-4xl sm:text-5xl font-semibold">Get in Touch</h2>
                            <p className="mt-4 text-muted-foreground text-lg">We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
                        </motion.div>

                        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                             <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                            >
                                <Card className="bg-card/80 backdrop-blur-sm border-border rounded-2xl">
                                    <CardHeader>
                                        <CardTitle>Send us a Message</CardTitle>
                                        <CardDescription>
                                            Any question or remarks? Just write us a message!
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <form className="space-y-6">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <Label htmlFor="first-name">First Name</Label>
                                                    <Input id="first-name" placeholder="John" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="last-name">Last Name</Label>
                                                    <Input id="last-name" placeholder="Doe" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email Address</Label>
                                                <Input id="email" type="email" placeholder="you@example.com" />
                                            </div>
                                             <div className="space-y-2">
                                                <Label htmlFor="subject">Subject</Label>
                                                <Input id="subject" placeholder="Your message subject" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="message">Message</Label>
                                                <Textarea id="message" placeholder="Type your message here." className="min-h-[120px]" />
                                            </div>
                                            <Button type="submit" className="w-full">Send Message</Button>
                                        </form>
                                    </CardContent>
                                </Card>
                            </motion.div>

                            <motion.div 
                                className="space-y-8"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7, delay: 0.4 }}
                            >
                                <div className="space-y-4">
                                     <h3 className="text-2xl font-semibold text-foreground">Contact Information</h3>
                                     <div className="space-y-3">
                                         <a href="mailto:support@vnhax.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Mail className="w-5 h-5" />
                                            </div>
                                            <span>support@vnhax.com</span>
                                         </a>
                                          <a href="tel:+1234567890" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Phone className="w-5 h-5" />
                                            </div>
                                            <span>+1 (234) 567-890</span>
                                         </a>
                                         <div className="flex items-center gap-4 text-muted-foreground">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <span>123 Gaming Lane, Tech City, 90210</span>
                                         </div>
                                     </div>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-semibold text-foreground">Follow Us</h3>
                                     <div className="flex items-center gap-4">
                                        <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-all"><Twitter className="w-5 h-5"/></a>
                                        <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-all"><Facebook className="w-5 h-5"/></a>
                                        <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-all"><Instagram className="w-5 h-5"/></a>
                                    </div>
                                </div>
                                <div className="relative">
                                    <Image src="https://i.ibb.co/dJxBbFks/brandasset.png" alt="Contact illustration" width={800} height={600} className="rounded-2xl" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
                <Footer />
            </div>
        </div>
    );
}

    