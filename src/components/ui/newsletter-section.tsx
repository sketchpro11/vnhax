
'use client';
import { Input } from "@/components/ui/input";
import ShimmerButton from "./shimmer-button";
import { Mail, ArrowRight } from "lucide-react";
import Earth from "@/components/ui/globe";

export function NewsletterSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="max-w-6xl mx-auto px-4">
                <div className="relative rounded-2xl border border-border overflow-hidden bg-card/50">
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)] dark:bg-grid-slate-100/[0.03]"></div>
                    </div>
                    <div className="relative z-10 grid md:grid-cols-2 items-center">
                        <div className="p-8 md:p-12 order-2 md:order-1">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                               Stay In The Loop
                            </h2>
                            <p className="text-muted-foreground md:text-lg max-w-2xl mb-8">
                                Subscribe to our newsletter to receive the latest updates, news, and special offers directly in your inbox.
                            </p>

                            <form className="w-full flex flex-col sm:flex-row items-center gap-3">
                               <div className="relative w-full">
                                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                 <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="h-14 pl-12 w-full text-base bg-background/80 backdrop-blur-sm rounded-xl focus:ring-2 focus:ring-primary"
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
                        </div>
                        <div className="order-1 md:order-2 h-64 md:h-full flex items-center justify-center min-h-[250px] md:min-h-[400px]">
                           <Earth className="w-full h-full max-w-[400px] md:max-w-full" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
