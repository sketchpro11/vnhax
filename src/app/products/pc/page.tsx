
'use client'
import React from 'react'
import HomeHeader from '@/app/header'
import { Check, Star, Crown, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const products = [
    {
        name: 'VNHAX VIP - bypass',
        icon: Crown,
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
        icon: Shield,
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
        icon: Zap,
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
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-950 dark:to-gray-900">
            <HomeHeader />

            <main className="pt-28 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
                            <Shield className="w-4 h-4" />
                            <span className="text-sm font-medium">Premium PC Products</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent mb-6">
                            PC Products
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            Explore our range of high-performance tools for PC gaming. Each product is crafted for security, 
                            speed, and a competitive edge.
                        </p>
                    </div>

                    {/* Products Grid */}
                    <div className="grid gap-12 lg:gap-16">
                        {products.map((product, productIndex) => {
                            const IconComponent = product.icon;
                            return (
                                <section
                                    key={product.name}
                                    className="scroll-mt-20"
                                    id={`product-${productIndex + 1}`}
                                >
                                    {/* Product Header */}
                                    <div className="text-center mb-12">
                                        <div className="flex items-center justify-center gap-3 mb-4">
                                            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                                                <IconComponent className="w-6 h-6" />
                                            </div>
                                            <h2 className="text-3xl font-bold text-foreground">{product.name}</h2>
                                        </div>
                                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    {/* Pricing Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
                                        {product.plans.map((plan, planIndex) => (
                                            <div
                                                key={plan.name}
                                                className={cn(
                                                    "group relative flex flex-col h-full rounded-3xl border-2 bg-card/80 backdrop-blur-xl p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2",
                                                    plan.popular 
                                                        ? "border-primary/20 shadow-xl bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5" 
                                                        : "border-border/50 hover:border-primary/20"
                                                )}
                                            >
                                                {/* Popular Badge */}
                                                {plan.popular && (
                                                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 z-10">
                                                        <div className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                                                            <Star className="w-4 h-4 fill-current" />
                                                            MOST POPULAR
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Card Content */}
                                                <div className="flex-1 flex flex-col">
                                                    {/* Plan Name */}
                                                    <h3 className={cn(
                                                        "text-2xl font-bold mb-4",
                                                        plan.popular ? "text-primary" : "text-foreground"
                                                    )}>
                                                        {plan.name}
                                                    </h3>

                                                    {/* Price */}
                                                    <div className="mb-6">
                                                        <div className="flex items-baseline gap-1">
                                                            <span className="text-4xl font-bold text-foreground">
                                                                {plan.price}
                                                            </span>
                                                            <span className="text-lg font-medium text-muted-foreground">
                                                                {plan.period}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Features List */}
                                                    <ul className="space-y-4 flex-1 mb-8">
                                                        {plan.features.map((feature, featureIndex) => (
                                                            <li 
                                                                key={featureIndex}
                                                                className="flex items-start gap-3 group/item"
                                                            >
                                                                <div className={cn(
                                                                    "w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-full mt-0.5 transition-colors",
                                                                    plan.popular 
                                                                        ? "bg-primary text-primary-foreground" 
                                                                        : "bg-primary/10 text-primary"
                                                                )}>
                                                                    <Check className="w-3.5 h-3.5" />
                                                                </div>
                                                                <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                                                                    {feature}
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    {/* CTA Button */}
                                                    <Button 
                                                        className={cn(
                                                            "w-full text-base py-6 font-semibold rounded-xl transition-all duration-300",
                                                            plan.popular 
                                                                ? "bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl hover:scale-105" 
                                                                : "bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 dark:text-gray-900 hover:shadow-lg hover:scale-105"
                                                        )}
                                                        size="lg"
                                                    >
                                                        Get Started
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )
                        })}
                    </div>

                    {/* Bottom CTA */}
                    <div className="text-center mt-20">
                        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-8 max-w-4xl mx-auto">
                            <h3 className="text-2xl font-bold text-foreground mb-4">
                                Ready to Enhance Your Gaming Experience?
                            </h3>
                            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                                Choose from our premium selection of PC gaming tools and take your gameplay to the next level.
                            </p>
                            <Button 
                                size="lg" 
                                className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-xl"
                            >
                                Browse All Products
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
