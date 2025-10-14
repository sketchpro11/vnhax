'use client';
import { Input } from "@/components/ui/input";
import ShimmerButton from "./shimmer-button";
import { Mail } from "lucide-react";
import { DottedGlowBackground } from "./dotted-glow-background";

export function NewsletterSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="max-w-3xl mx-auto px-4">
                <div className="relative rounded-2xl p-8 md:p-12 bg-card border border-border overflow-hidden text-center">
                     <DottedGlowBackground gap={20} radius={1} glowColorLightVar="hsl(var(--primary))" glowColorDarkVar="hsl(var(--primary))" />

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
                           Stay In The Loop
                        </h2>
                        <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto mb-8">
                            Subscribe to our newsletter to receive the latest updates, news, and special offers directly in your inbox.
                        </p>

                        <form className="max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-4">
                           <div className="relative w-full">
                             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <Input
                                type="email"
                                placeholder="Enter your email address"
                                className="h-14 pl-12 w-full text-base bg-background/50 backdrop-blur-sm"
                                required
                             />
                           </div>
                           <ShimmerButton
                             type="submit"
                             background="hsl(var(--primary))"
                             className="h-14 w-full sm:w-auto px-8 rounded-lg hover-shimmer-button"
                           >
                              <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white">
                                Subscribe
                              </span>
                           </ShimmerButton>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
