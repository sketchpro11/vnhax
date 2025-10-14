
'use client';
import { Input } from "@/components/ui/input";
import ShimmerButton from "./shimmer-button";
import { Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function NewsletterSection() {
    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
             <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
             <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_farthest-side,hsl(var(--primary)/0.1),#0000_120%)]" />

            <div className="relative z-20 max-w-2xl mx-auto px-4">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="bg-card/80 backdrop-blur-lg border border-border rounded-2xl p-8 md:p-12 text-center shadow-xl"
                >
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground mb-4">
                        Stay In The Loop
                    </h2>
                    <p className="text-muted-foreground md:text-lg mb-8">
                        Subscribe to our newsletter to receive the latest updates, news, and special offers directly in your inbox.
                    </p>

                    <form className="w-full max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-3">
                       <div className="relative w-full">
                         <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                         <Input
                            type="email"
                            placeholder="Enter your email"
                            className="h-14 pl-12 w-full text-base bg-background/50 rounded-xl focus:ring-2 focus:ring-primary border-border"
                            required
                         />
                       </div>
                       <ShimmerButton
                         type="submit"
                         background="hsl(var(--primary))"
                         className="h-14 w-full sm:w-auto px-6 rounded-xl hover-shimmer-button flex-shrink-0"
                       >
                          <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center gap-2">
                            <span>Subscribe</span>
                            <ArrowRight className="w-4 h-4" />
                          </span>
                       </ShimmerButton>
                    </form>
                    <p className="text-xs text-muted-foreground mt-4">We respect your privacy. No spam.</p>
                </motion.div>
            </div>
        </section>
    )
}
