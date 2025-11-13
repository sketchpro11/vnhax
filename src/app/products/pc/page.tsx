
'use client'
import React from 'react'
import HomeHeader from '@/app/header'
import { Check, Star, Shield, Zap, Crown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const products = [
    {
        name: 'VNHAX VIP - bypass',
        description: 'VNHAX VIP provides exclusive features for advanced gameplay, offering top-tier security, enhanced performance, and priority support for a premium gaming experience.',
        icon: Shield,
        gradient: 'from-purple-600 to-pink-600',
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
        icon: Zap,
        gradient: 'from-red-600 to-orange-600',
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
        icon: Crown,
        gradient: 'from-amber-600 to-yellow-600',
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
        <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            {/* Background Pattern */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.05),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            </div>

            <HomeHeader />

            <main className="relative pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <Sparkles className="w-4 h-4" />
                            Premium Gaming Tools
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-6">
                            PC Products
                        </h1>
                        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            Explore our range of high-performance tools for PC gaming. Each product is crafted for security, speed, and a competitive edge.
                        </p>
                    </div>

                    {/* Products Section */}
                    <div className="space-y-24">
                        {products.map((product, productIndex) => {
                            const Icon = product.icon
                            return (
                                <div key={product.name} className="relative">
                                    {/* Product Header */}
                                    <div className="text-center mb-12">
                                        <div className={`inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-gradient-to-br ${product.gradient} shadow-lg mb-6`}>
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                                            {product.name}
                                        </h2>
                                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    {/* Plans Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                                        {product.plans.map((plan, planIndex) => (
                                            <Card 
                                                key={plan.name}
                                                className={cn(
                                                    "relative group transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl",
                                                    plan.popular 
                                                        ? "ring-2 ring-primary/20 shadow-xl bg-gradient-to-br from-card to-card/50 border-primary/20" 
                                                        : "bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20"
                                                )}
                                            >
                                                {/* Popular Badge */}
                                                {plan.popular && (
                                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                                        <Badge className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 py-1.5 text-sm font-semibold shadow-lg">
                                                            <Star className="w-4 h-4 mr-1" />
                                                            POPULAR
                                                        </Badge>
                                                    </div>
                                                )}

                                                <CardHeader className="text-center pb-4">
                                                    <CardTitle className="text-xl font-semibold text-foreground">
                                                        {plan.name}
                                                    </CardTitle>
                                                    <div className="flex items-baseline justify-center gap-1 mt-4">
                                                        <span className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                                            {plan.price}
                                                        </span>
                                                        <span className="text-lg font-medium text-muted-foreground">
                                                            {plan.period}
                                                        </span>
                                                    </div>
                                                </CardHeader>

                                                <CardContent className="pt-0">
                                                    <div className="space-y-3">
                                                        {plan.features.map((feature, featureIndex) => (
                                                            <div key={featureIndex} className="flex items-start gap-3">
                                                                <div className={cn(
                                                                    "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                                                    plan.popular 
                                                                        ? "bg-primary/10" 
                                                                        : "bg-muted"
                                                                )}>
                                                                    <Check className={cn(
                                                                        "w-3 h-3",
                                                                        plan.popular ? "text-primary" : "text-muted-foreground"
                                                                    )} />
                                                                </div>
                                                                <span className="text-sm text-muted-foreground leading-relaxed">
                                                                    {feature}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <Button 
                                                        className={cn(
                                                            "w-full mt-6 py-3 text-base font-semibold transition-all duration-200",
                                                            plan.popular 
                                                                ? "bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg hover:shadow-xl" 
                                                                : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                                                        )}
                                                    >
                                                        {plan.popular ? "Get Started Now" : "Purchase Now"}
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </main>
        </div>
    )
}
