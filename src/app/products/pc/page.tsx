
'use client'
import React from 'react'
import HomeHeader from '@/app/header'
import { Check, Star, Crown, Shield, Zap, Sparkles, GamepadIcon, Target, Lock, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const products = [
    {
        name: 'VNHAX VIP',
        category: 'Premium Bypass',
        icon: Crown,
        gradient: 'from-purple-500 to-pink-500',
        description: 'Exclusive features for advanced gameplay with top-tier security and enhanced performance.',
        badge: 'Most Advanced',
        plans: [
            {
                name: 'Frozen Key',
                price: '$5',
                period: 'Day',
                duration: '24 Hours',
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
                name: 'Week Key',
                price: '$15',
                period: 'Week',
                duration: '7 Days',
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
                name: 'Month Key',
                price: '$30',
                period: 'Month',
                duration: '30 Days',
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
        name: 'Redeye',
        category: 'Performance Boost',
        icon: Target,
        gradient: 'from-blue-500 to-cyan-500',
        description: 'Powerful tools for boosting performance with focus on security, speed, and efficiency.',
        badge: 'Best Value',
        plans: [
            {
                name: 'Frozen Key',
                price: '$5',
                period: 'Day',
                duration: '24 Hours',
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
                name: 'Week Key',
                price: '$15',
                period: 'Week',
                duration: '7 Days',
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
                name: 'Month Key',
                price: '$30',
                period: 'Month',
                duration: '30 Days',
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
        name: 'Anubis',
        category: 'Rank Booster',
        icon: Bot,
        gradient: 'from-green-500 to-emerald-500',
        description: 'Enhance your PUBG rank with safe and secure gameplay for smooth climbing experience.',
        badge: 'New Release',
        plans: [
            {
                name: 'Week Key',
                price: '$20',
                period: 'Week',
                duration: '7 Days',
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
                name: 'Month Key',
                price: '$40',
                period: 'Month',
                duration: '30 Days',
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
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-blue-950/20 dark:to-purple-950/10">
            <HomeHeader />

            <main className="pt-28 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Enhanced Header */}
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
                            <Sparkles className="w-5 h-5 text-yellow-500" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                PREMIUM PC GAMING SOLUTIONS
                            </span>
                            <Sparkles className="w-5 h-5 text-yellow-500" />
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6">
                            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-gray-100 dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent">
                                PC Products
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            Discover cutting-edge gaming tools designed for <span className="font-semibold text-blue-600 dark:text-blue-400">maximum performance</span> and <span className="font-semibold text-green-600 dark:text-green-400">unbeatable security</span>
                        </p>
                    </div>

                    {/* Unique Product Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
                        {products.map((product, index) => {
                            const IconComponent = product.icon;
                            return (
                                <div
                                    key={product.name}
                                    className="group relative"
                                >
                                    {/* Main Product Card */}
                                    <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
                                        {/* Product Badge */}
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                            <div className={cn(
                                                "px-4 py-2 rounded-full text-xs font-bold text-white shadow-lg",
                                                product.gradient.includes('purple') && "bg-gradient-to-r from-purple-500 to-pink-500",
                                                product.gradient.includes('blue') && "bg-gradient-to-r from-blue-500 to-cyan-500",
                                                product.gradient.includes('green') && "bg-gradient-to-r from-green-500 to-emerald-500"
                                            )}>
                                                {product.badge}
                                            </div>
                                        </div>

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
                                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                                {product.category}
                                            </p>
                                        </div>

                                        {/* Description */}
                                        <p className="text-gray-600 dark:text-gray-300 text-center text-sm leading-relaxed mb-6">
                                            {product.description}
                                        </p>

                                        {/* Pricing Tiers */}
                                        <div className="space-y-4">
                                            {product.plans.map((plan) => (
                                                <div
                                                    key={plan.name}
                                                    className={cn(
                                                        "relative rounded-2xl p-4 border-2 transition-all duration-300 hover:scale-105",
                                                        plan.popular
                                                            ? "bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-800 dark:to-gray-600 border-yellow-400/50 shadow-lg"
                                                            : "bg-gray-50/50 dark:bg-gray-700/30 border-gray-200/50 dark:border-gray-600/50"
                                                    )}
                                                >
                                                    {plan.popular && (
                                                        <div className="absolute -top-2 -right-2">
                                                            <div className="flex items-center gap-1 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                                                                <Star className="w-3 h-3 fill-current" />
                                                                BEST
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="flex items-center justify-between mb-2">
                                                        <div>
                                                            <h4 className={cn(
                                                                "font-semibold",
                                                                plan.popular ? "text-white" : "text-gray-900 dark:text-white"
                                                            )}>
                                                                {plan.name}
                                                            </h4>
                                                            <p className={cn(
                                                                "text-xs",
                                                                plan.popular ? "text-gray-300" : "text-gray-500 dark:text-gray-400"
                                                            )}>
                                                                {plan.duration}
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <div className={cn(
                                                                "text-xl font-bold",
                                                                plan.popular ? "text-white" : "text-gray-900 dark:text-white"
                                                            )}>
                                                                {plan.price}
                                                            </div>
                                                            <div className={cn(
                                                                "text-xs",
                                                                plan.popular ? "text-gray-300" : "text-gray-500 dark:text-gray-400"
                                                            )}>
                                                                per {plan.period.toLowerCase()}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <Button
                                                        className={cn(
                                                            "w-full text-sm font-semibold rounded-xl transition-all duration-300",
                                                            plan.popular
                                                                ? "bg-white text-gray-900 hover:bg-gray-100 hover:scale-105 shadow-lg"
                                                                : "bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-800 dark:to-gray-600 text-white hover:scale-105"
                                                        )}
                                                        size="sm"
                                                    >
                                                        Get Started
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Floating Elements */}
                                    <div className="absolute -z-10 top-4 -right-4 w-24 h-24 bg-blue-200/20 dark:bg-blue-400/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                                    <div className="absolute -z-10 bottom-4 -left-4 w-20 h-20 bg-purple-200/20 dark:bg-purple-400/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Feature Showcase */}
                    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-700/50 p-12 shadow-2xl">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-blue-900 dark:from-gray-100 dark:to-blue-100 bg-clip-text text-transparent mb-4">
                                Why Choose Our Products?
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                                Built for professional gamers who demand the best performance and security
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Shield, title: "100% Undetected", desc: "Advanced bypass technology" },
                                { icon: Zap, title: "High Performance", desc: "Low CPU usage & fast execution" },
                                { icon: Lock, title: "Secure & Safe", desc: "Regular security updates" },
                                { icon: GamepadIcon, title: "Easy to Use", desc: "One-click setup process" }
                            ].map((feature, index) => (
                                <div key={index} className="text-center group">
                                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        <feature.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="text-center mt-16">
                        <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl p-12 text-white shadow-2xl">
                            <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
                            <h3 className="text-3xl font-black mb-4">
                                Ready to Dominate the Game?
                            </h3>
                            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
                                Join thousands of professional gamers who trust our premium tools for competitive advantage
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button 
                                    size="lg"
                                    className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-6 text-lg font-bold rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
                                >
                                    <GamepadIcon className="w-5 h-5 mr-2" />
                                    Browse All Products
                                </Button>
                                <Button 
                                    size="lg"
                                    variant="outline" 
                                    className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-bold rounded-2xl backdrop-blur-sm hover:scale-105 transition-transform duration-300"
                                >
                                    View Features
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
