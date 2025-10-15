
'use client';
import { Input } from "@/components/ui/input";
import ShimmerButton from "./shimmer-button";
import { Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function NewsletterSection() {
    return (
        <section className="relative py-16 md:py-24 overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute inset-0 w-full h-full bg-primary/5 [mask-image:radial-gradient(400px_at_center,white,transparent)]"
            />
            
            <div className="relative z-10 max-w-5xl mx-auto px-4">
                <div className="bg-card/80 backdrop-blur-sm border border-border rounded-3xl p-8 md:p-12 lg:p-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true }}
                        >
                            <div className="mx-auto w-fit mb-6 bg-primary/10 p-3 rounded-2xl border border-primary/20">
                                <Mail className="w-8 h-8 text-primary" />
                            </div>

                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                                Stay In The Loop
                            </h2>
                            <p className="text-muted-foreground md:text-lg mb-8">
                                Subscribe to our newsletter to receive the latest updates, news, and special offers directly in your inbox.
                            </p>

                            <form className="w-full flex flex-col sm:flex-row items-center gap-3 bg-background/50 p-2 rounded-2xl border border-border/80">
                               <div className="relative w-full">
                                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                 <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="h-12 pl-12 w-full text-base bg-transparent border-none focus:ring-0 focus:outline-none"
                                    required
                                 />
                               </div>
                               <ShimmerButton
                                 type="submit"
                                 background="hsl(var(--primary))"
                                 className="h-12 w-full sm:w-auto px-6 rounded-xl hover-shimmer-button flex-shrink-0"
                               >
                                  <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center gap-2">
                                    <span>Subscribe</span>
                                    <ArrowRight className="w-4 h-4" />
                                  </span>
                               </ShimmerButton>
                            </form>
                            <p className="text-xs text-muted-foreground mt-4">We respect your privacy. No spam.</p>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                            className="relative hidden md:block"
                        >
                           <div className="aspect-square w-full max-w-sm mx-auto relative">
                                <div className="absolute inset-12 bg-primary/10 rounded-full blur-2xl"></div>
                                <Image 
                                    src="https://iili.io/KNs1qWv.png"
                                    alt="Newsletter illustration"
                                    width={500}
                                    height={500}
                                    className="relative z-10"
                                />
                           </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
