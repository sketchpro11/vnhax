
'use client'
import React, { useState } from 'react'
import HomeHeader from '@/app/header'
import { Check, Star, Crown, Shield, Zap, Sparkles, GamepadIcon, Target, Lock, Bot, Calendar, Clock, Users, Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

// Enhanced product data with prices per period
const products = [
    {
        id: 1,
        name: 'VNHAX VIP',
        category: 'Premium Bypass',
        icon: Crown,
        gradient: 'from-purple-500 to-pink-500',
        badgeGradient: 'from-purple-600 to-pink-600',
        description: 'Exclusive features for advanced gameplay with top-tier security and enhanced performance.',
        features: [
            '100% Safe & Secure',
            'Special Kill Effects', 
            'Best Recoil Control',
            'ESP, Skins & Aimbot',
            'Integrated Emulator Bypass',
            'Easy One-Click Setup',
            'Regular Undetected Updates',
            'Low Resource Usage'
        ],
        plans: {
            day: {
                price: 5,
                originalPrice: 8,
                period: 'day',
                duration: '24 Hours',
                popular: false,
                savings: 38
            },
            week: {
                price: 15,
                originalPrice: 25,
                period: 'week',
                duration: '7 Days',
                popular: false,
                savings: 40
            },
            month: {
                price: 30,
                originalPrice: 50,
                period: 'month',
                duration: '30 Days',
                popular: true,
                savings: 40
            }
        }
    },
    {
        id: 2,
        name: 'Redeye',
        category: 'Performance Boost',
        icon: Target,
        gradient: 'from-blue-500 to-cyan-500',
        badgeGradient: 'from-blue-600 to-cyan-600',
        description: 'Powerful tools for boosting performance with focus on security, speed, and efficiency.',
        features: [
            'Players, Bots & Airdrop ESP',
            'HWID Spoofer & Emulator Bypass',
            'Aimbot & Recoil Control',
            'Radar & Item Visuals',
            '24/7 Dedicated Support',
            'Intuitive HUD',
            'Auto-Config Presets',
            'Priority Updates & Hotfixes'
        ],
        plans: {
            day: {
                price: 5,
                originalPrice: 7,
                period: 'day',
                duration: '24 Hours',
                popular: false,
                savings: 29
            },
            week: {
                price: 15,
                originalPrice: 20,
                period: 'week',
                duration: '7 Days',
                popular: false,
                savings: 25
            },
            month: {
                price: 30,
                originalPrice: 40,
                period: 'month',
                duration: '30 Days',
                popular: true,
                savings: 25
            }
        }
    },
    {
        id: 3,
        name: 'Anubis',
        category: 'Rank Booster',
        icon: Bot,
        gradient: 'from-green-500 to-emerald-500',
        badgeGradient: 'from-green-600 to-emerald-600',
        description: 'Enhance your PUBG rank with safe and secure gameplay for smooth climbing experience.',
        features: [
            'Silent Aimbot',
            'Aimbot FOV Value',
            'Draw FOV as Circle',
            'Skip Knocked Enemies',
            'Show Current Aim Position',
            'Draw Line to Target Bone',
            'Low CPU Usage',
            'Customizable Aim Smoothing'
        ],
        plans: {
            week: {
                price: 20,
                originalPrice: 30,
                period: 'week',
                duration: '7 Days',
                popular: false,
                savings: 33
            },
            month: {
                price: 40,
                originalPrice: 60,
                period: 'month',
                duration: '30 Days',
                popular: true,
                savings: 33
            }
        }
    }
]

type BillingPeriod = 'day' | 'week' | 'month'

export default function PCProductsPage() {
    const [activePeriod, setActivePeriod] = useState<BillingPeriod>('month')
    const [animatePrice, setAnimatePrice] = useState(false)

    const handlePeriodChange = (period: BillingPeriod) => {
        setAnimatePrice(true)
        setActivePeriod(period)
        setTimeout(() => setAnimatePrice(false), 500)
    }

    const getPeriodLabel = (period: BillingPeriod) => {
        switch (period) {
            case 'day': return 'Daily'
            case 'week': return 'Weekly'
            case 'month': return 'Monthly'
            default: return 'Monthly'
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-blue-950/20 dark:to-purple-950/10">
            <HomeHeader />

            <main className="pt-28 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
                            <Rocket className="w-5 h-5 text-blue-500" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                FLEXIBLE PLANS FOR EVERY GAMER
                            </span>
                            <Rocket className="w-5 h-5 text-blue-500" />
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6">
                            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-gray-100 dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent">
                                PC Products
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            Choose your preferred billing cycle. <span className="font-semibold text-blue-600 dark:text-blue-400">Switch between Daily, Weekly, and Monthly</span> plans with ease.
                        </p>
                    </div>

                    {/* Period Switching Tabs */}
                    <div className="flex justify-center mb-12">
                        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-2 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
                            <div className="flex gap-1">
                                {(['day', 'week', 'month'] as BillingPeriod[]).map((period) => (
                                    <button
                                        key={period}
                                        onClick={() => handlePeriodChange(period)}
                                        className={cn(
                                            "px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                                            activePeriod === period
                                                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                                                : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-gray-700/50"
                                        )}
                                    >
                                        {period === 'day' && <Clock className="w-4 h-4" />}
                                        {period === 'week' && <Calendar className="w-4 h-4" />}
                                        {period === 'month' && <Users className="w-4 h-4" />}
                                        {getPeriodLabel(period)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
                        {products.map((product) => {
                            const IconComponent = product.icon
                            const plan = product.plans[activePeriod]
                            
                            if (!plan) return null

                            return (
                                <div
                                    key={`${product.id}-${activePeriod}`}
                                    className="group relative"
                                >
                                    {/* Main Product Card */}
                                    <div className={cn(
                                        "relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl border-2 p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col",
                                        plan.popular 
                                            ? "border-yellow-400/50 bg-gradient-to-br from-yellow-50/50 to-orange-50/30 dark:from-yellow-950/20 dark:to-orange-950/10" 
                                            : "border-gray-200/50 dark:border-gray-700/50"
                                    )}>
                                        {/* Popular Badge */}
                                        {plan.popular && (
                                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                                                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    MOST POPULAR
                                                </div>
                                            </div>
                                        )}

                                        {/* Product Header */}
                                        <div className="text-center mb-6">
                                            <div className={cn(
                                                "w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-lg",
                                                product.gradient
                                            )}>
                                                <IconComponent className="w-8 h-8 text-white" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                                {product.name}
                                            </h3>
                                            <div className={cn(
                                                "inline-flex px-3 py-1 rounded-full text-xs font-bold text-white",
                                                `bg-gradient-to-r ${product.badgeGradient}`
                                            )}>
                                                {product.category}
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-gray-600 dark:text-gray-300 text-center text-sm leading-relaxed mb-6 flex-grow-0">
                                            {product.description}
                                        </p>

                                        {/* Animated Price Section */}
                                        <div className="text-center mb-6">
                                            <div className={cn(
                                                "transition-all duration-500 transform",
                                                animatePrice ? "scale-110 opacity-0" : "scale-100 opacity-100"
                                            )}>
                                                <div className="flex items-center justify-center gap-2 mb-2">
                                                    <span className="text-4xl font-black text-gray-900 dark:text-white">
                                                        ${plan.price}
                                                    </span>
                                                    <span className="text-lg font-semibold text-gray-500 dark:text-gray-400">
                                                        / {activePeriod}
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-sm">
                                                    <span className="text-gray-400 dark:text-gray-500 line-through">
                                                        ${plan.originalPrice}
                                                    </span>
                                                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full font-bold">
                                                        Save {plan.savings}%
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                                    {plan.duration} access
                                                </p>
                                            </div>
                                        </div>

                                        {/* Features List */}
                                        <div className="space-y-3 mb-8 flex-grow">
                                            {product.features.map((feature, index) => (
                                                <div 
                                                    key={index}
                                                    className="flex items-center gap-3 group/item"
                                                >
                                                    <div className={cn(
                                                        "w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-300",
                                                        plan.popular 
                                                            ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white" 
                                                            : `bg-gradient-to-r ${product.gradient} text-white`
                                                    )}>
                                                        <Check className="w-3.5 h-3.5" />
                                                    </div>
                                                    <span className="text-sm text-gray-600 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors">
                                                        {feature}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CTA Button */}
                                        <Button
                                            className={cn(
                                                "w-full text-base font-bold py-4 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105",
                                                plan.popular
                                                    ? "bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900"
                                                    : `bg-gradient-to-r ${product.gradient} hover:shadow-2xl text-white`
                                            )}
                                        >
                                            <GamepadIcon className="w-5 h-5 mr-2" />
                                            Get {product.name} - ${plan.price}
                                        </Button>
                                    </div>

                                    {/* Floating Background Elements */}
                                    <div className={cn(
                                        "absolute -z-10 top-4 -right-4 w-24 h-24 rounded-full blur-xl opacity-50 transition-all duration-500",
                                        product.gradient.includes('purple') && "bg-purple-200/40 dark:bg-purple-400/10",
                                        product.gradient.includes('blue') && "bg-blue-200/40 dark:bg-blue-400/10",
                                        product.gradient.includes('green') && "bg-green-200/40 dark:bg-green-400/10"
                                    )}></div>
                                    <div className={cn(
                                        "absolute -z-10 bottom-4 -left-4 w-20 h-20 rounded-full blur-xl opacity-50 transition-all duration-500",
                                        product.gradient.includes('purple') && "bg-pink-200/40 dark:bg-pink-400/10",
                                        product.gradient.includes('blue') && "bg-cyan-200/40 dark:bg-cyan-400/10",
                                        product.gradient.includes('green') && "bg-emerald-200/40 dark:bg-emerald-400/10"
                                    )}></div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Comparison Section */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 p-8 shadow-2xl mb-12">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-blue-900 dark:from-gray-100 dark:to-blue-100 bg-clip-text text-transparent mb-4">
                                Plan Comparison
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300">
                                Choose the perfect plan that fits your gaming needs and budget
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {(['day', 'week', 'month'] as BillingPeriod[]).map((period) => (
                                <div 
                                    key={period}
                                    className={cn(
                                        "text-center p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer",
                                        activePeriod === period
                                            ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 shadow-lg scale-105"
                                            : "border-gray-200/50 dark:border-gray-600/50 hover:border-gray-300 dark:hover:border-gray-500"
                                    )}
                                    onClick={() => handlePeriodChange(period)}
                                >
                                    <div className={cn(
                                        "w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 transition-all duration-300",
                                        activePeriod === period
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                                    )}>
                                        {period === 'day' && <Clock className="w-6 h-6" />}
                                        {period === 'week' && <Calendar className="w-6 h-6" />}
                                        {period === 'month' && <Users className="w-6 h-6" />}
                                    </div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                                        {getPeriodLabel(period)}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {period === 'day' && 'Perfect for testing'}
                                        {period === 'week' && 'Great for tournaments'}
                                        {period === 'month' && 'Best value for pros'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="text-center">
                        <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl p-12 text-white shadow-2xl">
                            <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                            <h3 className="text-3xl font-black mb-4">
                                Ready to Level Up Your Game?
                            </h3>
                            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
                                Join thousands of professional gamers who trust our premium tools. Switch between flexible plans that suit your gaming schedule.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button 
                                    size="lg"
                                    className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-6 text-lg font-bold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
                                >
                                    <GamepadIcon className="w-5 h-5 mr-2" />
                                    Start Gaming Now
                                </Button>
                                <Button 
                                    size="lg"
                                    variant="outline" 
                                    className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-bold rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300"
                                >
                                    View All Features
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
