
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, MessageSquare, LifeBuoy, ArrowUpRight, Smile, MessageCircle, BookOpen, User, Send, AtSign, Building, PhoneCall, Link as LinkIcon, PlusCircle, LayoutGrid, HelpCircle } from 'lucide-react';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"


export default function ContactPage() {
    const faqItems = [
      {
        icon: <Smile className="w-5 h-5 text-primary" />,
        question: "Is there a free trial available?",
        answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free 30-minute onboarding call to get you up and running."
      },
      {
        icon: <LayoutGrid className="w-5 h-5 text-primary" />,
        question: "Can I change my plan later?",
        answer: "Of course you can! Our pricing scales with your company. Chat to our friendly team to find a solution that works for you as you grow."
      },
      {
        icon: <User className="w-5 h-5 text-primary" />,
        question: "What is your cancellation policy?",
        answer: "We understand that things change. You can cancel your plan at any time and we’ll refund you the difference already paid."
      },
      {
        icon: <PlusCircle className="w-5 h-5 text-primary" />,
        question: "Can other info be added to an invoice?",
        answer: "At the moment, the only way to add additional information to invoices is to add the information to the workspace’s name manually."
      },
      {
        icon: <AtSign className="w-5 h-5 text-primary" />,
        question: "How do I change my account email?",
        answer: "You can change the email address associated with your account by going to untitled.com/account from a laptop or desktop."
      },
      {
        icon: <HelpCircle className="w-5 h-5 text-primary" />,
        question: "Do you provide tutorials?",
        answer: "Not yet, but we’re working on it! In the meantime, we’ve done our best to make it intuitive and we’re building our documentation."
      },
       {
        icon: <HelpCircle className="w-5 h-5 text-primary" />,
        question: "How does billing work?",
        answer: "Plans are per workspace, not per account. You can upgrade one workspace, and still have any number of free workspaces."
      },
        {
        icon: <HelpCircle className="w-5 h-5 text-primary" />,
        question: "How does support work?",
        answer: "If you’re having trouble with Untitled UI, we’re here to try and help via hello@untitled.com. We’re a small team, but will get back to soon."
      },
    ];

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

                {/* FAQ Section */}
                <section className="py-16 sm:py-20 bg-muted/30 dark:bg-card/50">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Frequently asked questions</h2>
                        </div>
                        <Accordion type="single" collapsible className="w-full space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                              {faqItems.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index}`} className="border-b">
                                    <AccordionTrigger className="text-left text-base sm:text-lg font-medium hover:no-underline">
                                        <div className="flex items-start gap-4">
                                            {item.icon}
                                            <span>{item.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pt-2 pl-9 text-base text-muted-foreground">
                                        {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                              ))}
                          </div>
                        </Accordion>
                    </div>
                </section>
                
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

    

    