
'use client';
import HomeHeader from '../header';
import { ContactCard } from '@/components/ui/contact-card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import AnimatedBeamInput from '@/components/ui/animated-beam-input';
import ShimmerButton from '@/components/ui/shimmer-button';
import dynamic from 'next/dynamic';

const FaqSection = dynamic(() => import('@/components/sections/faq-section'), { loading: () => null });
const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });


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
            <main className="space-y-12">
                 <div className="pt-36 sm:pt-40 px-4">
                    <ContactCard
                        className="max-w-6xl mx-auto"
                        phones={[
                            { icon: Phone, label: 'Support', value: '+92 335 5448505' },
                            { icon: Phone, label: 'Developer', value: '+92 302 1550385' },
                            { icon: Phone, label: 'General', value: '+447532830145' },
                        ]}
                        emails={[
                            { icon: Mail, label: 'Sales', value: 'sales@vnhax.site' },
                            { icon: Mail, label: 'Support', value: 'support@vnhax.com' },
                            { icon: Mail, label: 'General', value: 'info@vnhax.com' },
                        ]}
                    >
                        <form className="space-y-4 w-full">
                            <div className="grid grid-cols-2 gap-4">
                                <AnimatedBeamInput placeholder="First Name" />
                                <AnimatedBeamInput placeholder="Last Name" />
                            </div>
                            <AnimatedBeamInput type="email" placeholder="Email Address" />
                            <AnimatedBeamInput placeholder="Subject" />
                            <Textarea placeholder="Your Message" rows={4} className="bg-white dark:bg-gray-900"/>
                            <ShimmerButton
                                type="submit"
                                background="hsl(var(--primary))"
                                className="h-12 w-full rounded-xl hover-shimmer-button flex-shrink-0"
                                >
                                <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center gap-2">
                                    <span>Send Message</span>
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </ShimmerButton>
                        </form>
                    </ContactCard>
                </div>

                <FaqSection />
                <NewsletterSection />
                <Footer />
            </main>
        </div>
    );
}
