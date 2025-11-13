
'use client'
import React from 'react'
import HomeHeader from '@/app/header'
import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const products = [
    {
        name: 'VNHAX VIP - bypass',
        description: 'VNHAX VIP provides exclusive features for advanced gameplay, offering top-tier security, enhanced performance, and priority support for a premium gaming experience.',
        plans: [
            {
                name: 'Vnhax Frozen Key',
                price: '$5',
                period: '/ Day',
                features: [
                    '100% Safe & Secure',
                    'Special Kill Effects',
                    'Best Recoil Control',
                    'ESP, Skins & Aimbot',
                    'Integrated Emulator Bypass',
                    'Easy One-Click Setup',
                    'Regular Undetected Updates',
                    'Low Resource Usage'
                ]
            },
            {
                name: 'Vnhax Week Key',
                price: '$15',
                period: '/ Week',
                features: [
                    '100% Safe & Secure',
                    'Special Kill Effects',
                    'Best Recoil Control',
                    'ESP, Skins & Aimbot',
                    'Integrated Emulator Bypass',
                    'Easy One-Click Setup',
                    'Regular Undetected Updates',
                    'Low Resource Usage'
                ]
            },
            {
                name: 'Vnhax Month Key',
                price: '$30',
                period: '/ Month',
                popular: true,
                features: [
                    '100% Safe & Secure',
                    'Special Kill Effects',
                    'Best Recoil Control',
                    'ESP, Skins & Aimbot',
                    'Integrated Emulator Bypass',
                    'Easy One-Click Setup',
                    'Regular Undetected Updates',
                    'Low Resource Usage'
                ]
            }
        ]
    },
    {
        name: 'Redeye - bypass',
        description: 'Redeye offers powerful tools for boosting your performance in games, ensuring enhanced gameplay with a focus on security, speed, and efficiency.',
        plans: [
            {
                name: 'Redeye Frozen Key',
                price: '$5',
                period: '/ Day',
                features: [
                    'Players, Bots & Airdrop ESP',
                    'HWID Spoofer & Emulator Bypass',
                    'Aimbot & Recoil Control',
                    'Radar & Item Visuals',
                    '24/7 Dedicated Support',
                    'Intuitive HUD',
                    'Auto-Config Presets',
                    'Priority Updates & Hotfixes'
                ]
            },
            {
                name: 'Redeye Week Key',
                price: '$15',
                period: '/ Week',
                features: [
                    'Players, Bots & Airdrop ESP',
                    'HWID Spoofer & Emulator Bypass',
                    'Aimbot & Recoil Control',
                    'Radar & Item Visuals',
                    '24/7 Dedicated Support',
                    'Intuitive HUD',
                    'Auto-Config Presets',
                    'Priority Updates & Hotfixes'
                ]
            },
            {
                name: 'Redeye Month Key',
                price: '$30',
                period: '/ Month',
                popular: true,
                features: [
                    'Players, Bots & Airdrop ESP',
                    'HWID Spoofer & Emulator Bypass',
                    'Aimbot & Recoil Control',
                    'Radar & Item Visuals',
                    '24/7 Dedicated Support',
                    'Intuitive HUD',
                    'Auto-Config Presets',
                    'Priority Updates & Hotfixes'
                ]
            }
        ]
    },
    {
        name: 'Anubis - bypass',
        description: 'Anubis Boost enhances your PUBG rank with safe and secure gameplay, ensuring a smooth and risk-free experience while climbing the ranks.',
        plans: [
            {
                name: 'Anubis Week Key',
                price: '$20',
                period: '/ Week',
                features: [
                    'Silent Aimbot',
                    'Aimbot FOV value',
                    'Draw FOV as Circle',
                    'Skip Knocked Enemies',
                    'Show Current Aim Position',
                    'Draw Line to Target Bone',
                    'Low CPU Usage',
                    'Customizable Aim Smoothing'
                ]
            },
            {
                name: 'Anubis Month Key',
                price: '$40',
                period: '/ Month',
                popular: true,
                features: [
                    'Silent Aimbot',
                    'Aimbot FOV value',
                    'Draw FOV as Circle',
                    'Skip Knocked Enemies',
                    'Show Current Aim Position',
                    'Draw Line to Target Bone',
                    'Low CPU Usage',
                    'Customizable Aim Smoothing'
                ]
            }
        ]
    }
]

export default function PCProductsPage() {
    return (
        <div className="relative bg-background min-h-screen">
            <div className="absolute inset-0 -z-0 h-full w-full bg-background dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b from-background via-transparent to-transparent"></div>

            <HomeHeader />

            <main className="pt-32 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl sm:text-5xl font-bold text-foreground">PC Products</h1>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Explore our range of high-performance tools for PC gaming. Each product is crafted for security, speed, and a competitive edge.
                        </p>
                    </motion.div>

                    <div className="space-y-16">
                        {products.map((product, productIndex) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: productIndex * 0.1 }}
                            >
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl font-bold text-foreground capitalize">{product.name}</h2>
                                    <p className="mt-2 text-muted-foreground max-w-xl mx-auto">{product.description}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
                                    {product.plans.map((plan, planIndex) => (
                                        <motion.div
                                            key={plan.name}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true, amount: 0.5 }}
                                            transition={{ duration: 0.5, delay: planIndex * 0.1 }}
                                            className={cn(
                                                "relative flex flex-col rounded-2xl border bg-card/80 backdrop-blur-sm p-8 shadow-lg",
                                                plan.popular ? "border-primary/50" : "border-border"
                                            )}
                                        >
                                            {plan.popular && (
                                                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                                    <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                                                        <Star className="w-4 h-4" />
                                                        POPULAR
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                                                <div className="mt-4 flex items-baseline text-foreground">
                                                    <span className="text-4xl font-extrabold tracking-tight">{plan.price}</span>
                                                    <span className="ml-1 text-xl font-semibold text-muted-foreground">{plan.period}</span>
                                                </div>
                                                
                                                <ul className="mt-6 space-y-4">
                                                    {plan.features.map((feature, featureIndex) => (
                                                        <li key={featureIndex} className="flex items-start gap-3">
                                                            <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center bg-primary/10 rounded-full mt-1">
                                                                <Check className="w-3.5 h-3.5 text-primary" />
                                                            </div>
                                                            <span className="text-muted-foreground">{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <Button 
                                                className={cn(
                                                    "w-full mt-8 text-base py-6 transition-transform duration-200",
                                                    plan.popular ? "bg-primary hover:bg-primary/90" : "bg-muted text-muted-foreground hover:bg-muted/80",
                                                    "hover:scale-105"
                                                )}
                                            >
                                                Purchase Now
                                            </Button>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
