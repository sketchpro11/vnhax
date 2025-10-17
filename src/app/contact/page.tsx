
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, LifeBuoy, ArrowUpRight, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import FaqSection from '@/components/sections/faq-section';

export default function ContactPage() {
    return (
        <div className="bg-background text-foreground">
            <HomeHeader />
            <div className="pt-24 sm:pt-32">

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
                
                {/* Still have questions Section */}
                <section className="py-16 sm:py-20">
                     <div className="max-w-4xl mx-auto px-4">
                        <Card className="bg-muted/30 dark:bg-card/50 p-8 rounded-2xl text-center">
                             <div className="flex justify-center mb-4">
                                 <Image src="https://i.pravatar.cc/80" alt="Avatar" width={64} height={64} className="rounded-full" />
                             </div>
                             <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
                             <p className="text-muted-foreground mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
                             <div className="flex justify-center gap-4">
                                <Button variant="outline" size="lg">Documentation <ArrowUpRight className="w-4 h-4 ml-2" /></Button>
                                <Button size="lg">Get in touch</Button>
                             </div>
                        </Card>
                     </div>
                </section>
            </div>
            <Footer />
        </div>
    );
}
