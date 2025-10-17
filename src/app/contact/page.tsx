
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, LifeBuoy, ArrowUpRight, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import FaqSection from '@/components/sections/faq-section';
import { NewsletterSection } from '@/components/ui/newsletter-section';

export default function ContactPage() {
    return (
        <div className="relative dark:bg-black bg-white">
             <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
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
            <div className="pt-24 sm:pt-32 relative">
                {/* Hero Section */}
                <section className="py-16 sm:py-20 text-center relative">
                    <div className="absolute inset-0 -z-10">
                        <Image 
                            src="https://i.ibb.co/VvzH0vN/dotted-world-map.png"
                            layout="fill"
                            objectFit="cover"
                            alt="World map"
                            className="opacity-20 dark:opacity-10"
                        />
                         <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
                    </div>
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                            Contact us
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                            Get in touch with our team
                        </h1>
                        <p className="mt-4 md:mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                            We have the team and know-how to help you scale 10x faster.
                        </p>
                    </div>
                </section>

                {/* Contact Cards Section */}
                <section className="py-16 sm:py-20">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                        <MessageSquare className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">Chat to sales</CardTitle>
                                    <CardDescription>Speak to our friendly team.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <a href="mailto:sales@untitledui.com" className="text-primary font-medium hover:underline">
                                        sales@untitledui.com
                                    </a>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                        <LifeBuoy className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">Chat to support</CardTitle>
                                    <CardDescription>We're here to help.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <a href="mailto:support@untitledui.com" className="text-primary font-medium hover:underline">
                                        support@untitledui.com
                                    </a>
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">Visit us</CardTitle>
                                    <CardDescription>Visit our office HQ.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <a href="#" className="text-primary font-medium hover:underline">
                                        View on Google Maps
                                    </a>
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader>
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">Call us</CardTitle>
                                    <CardDescription>Mon-Fri from 8am to 5pm.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <a href="tel:+15550000000" className="text-primary font-medium hover:underline">
                                        +1 (555) 000-0000
                                    </a>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                <FaqSection />
                
                <NewsletterSection />
                 <Footer />
            </div>
        </div>
    );
}
