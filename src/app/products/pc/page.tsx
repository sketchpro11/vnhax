
'use client'
import React, { useState } from 'react'
import HomeHeader from '@/app/header'
import { Check, Star, Crown, Target, Bot, Zap, Shield, Sparkles, Calendar, Clock, Users, GamepadIcon, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type BillingPeriod = 'day' | 'week' | 'month'

const products = [
  {
    id: 1,
    name: 'VNHAX VIP',
    icon: Crown,
    category: 'Ultimate Bypass',
    tagline: 'Premium security with advanced features',
    gradient: 'from-purple-500 to-pink-500',
    features: ['100% Undetected', 'Kill Effects', 'Recoil Control', 'ESP & Aimbot'],
    plans: {
      day: { price: 5, duration: '24 Hours', popular: false },
      week: { price: 15, duration: '7 Days', popular: false },
      month: { price: 30, duration: '30 Days', popular: true }
    }
  },
  {
    id: 2, 
    name: 'Redeye',
    icon: Target,
    category: 'Performance Boost',
    tagline: 'Maximum speed and efficiency',
    gradient: 'from-blue-500 to-cyan-500',
    features: ['HWID Spoofer', 'Aimbot', 'Radar Visuals', '24/7 Support'],
    plans: {
      day: { price: 5, duration: '24 Hours', popular: false },
      week: { price: 15, duration: '7 Days', popular: false },
      month: { price: 30, duration: '30 Days', popular: true }
    }
  },
  {
    id: 3,
    name: 'Anubis',
    icon: Bot,
    category: 'Rank Booster', 
    tagline: 'Climb ranks effortlessly',
    gradient: 'from-green-500 to-emerald-500',
    features: ['Silent Aimbot', 'Low CPU Usage', 'Customizable', 'Smooth Aiming'],
    plans: {
      week: { price: 20, duration: '7 Days', popular: false },
      month: { price: 40, duration: '30 Days', popular: true }
    }
  }
]

export default function PCProductsPage() {
  const [activePeriod, setActivePeriod] = useState<BillingPeriod>('month')
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const periodLabels = {
    day: { label: 'Daily', icon: Clock, desc: 'Perfect for testing' },
    week: { label: 'Weekly', icon: Calendar, desc: 'Great for tournaments' }, 
    month: { label: 'Monthly', icon: Users, desc: 'Best value for pros' }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/20 dark:from-gray-900 dark:to-blue-950/10">
      <HomeHeader />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* 🎯 Professional Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-6">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-semibold">TRUSTED BY PRO GAMERS</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Premium <span className="text-blue-600">PC Gaming</span> Tools
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Choose from our carefully crafted gaming solutions. Switch between flexible billing cycles.
            </p>
          </div>

          {/* 🔄 Smart Period Switcher */}
          <div className="flex justify-center mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-2 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex gap-1">
                {(Object.keys(periodLabels) as BillingPeriod[]).map((period) => {
                  const PeriodIcon = periodLabels[period].icon
                  return (
                    <button
                      key={period}
                      onClick={() => setActivePeriod(period)}
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300",
                        activePeriod === period
                          ? "bg-blue-500 text-white shadow-md"
                          : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-gray-700/50"
                      )}
                    >
                      <PeriodIcon className="w-4 h-4" />
                      {periodLabels[period].label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* 🃏 Unique Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const IconComponent = product.icon
              const plan = product.plans[activePeriod]
              
              if (!plan) return null

              return (
                <div
                  key={product.id}
                  className="group relative"
                  onMouseEnter={() => setHoveredCard(product.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Main Card */}
                  <div className={cn(
                    "relative bg-white dark:bg-gray-800 rounded-3xl border-2 p-8 transition-all duration-500 h-full flex flex-col",
                    plan.popular 
                      ? "border-blue-500 shadow-2xl" 
                      : "border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl"
                  )}>
                    
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                          ⭐ MOST POPULAR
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
                      
                      <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm mb-1">
                        {product.category}
                      </p>
                      
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        {product.tagline}
                      </p>
                    </div>

                    {/* Animated Price Section */}
                    <div className="text-center mb-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 transition-all duration-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/20">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">
                          ${plan.price}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">
                          / {activePeriod}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {plan.duration} access
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-6 flex-grow">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
                            plan.popular 
                              ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                          )}>
                            <Check className="w-3 h-3" />
                          </div>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button
                      className={cn(
                        "w-full font-semibold py-3 rounded-xl transition-all duration-300",
                        plan.popular
                          ? "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
                          : "bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600 hover:scale-105"
                      )}
                    >
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Floating Animation Elements */}
                  <div className={cn(
                    "absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl transition-all duration-500 -z-10",
                    hoveredCard === product.id ? "opacity-100 scale-105" : "opacity-0 scale-100"
                  )} />
                </div>
              )
            })}
          </div>

          {/* 💡 Feature Highlights */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "100% Secure",
                description: "Advanced anti-detection technology"
              },
              {
                icon: Zap, 
                title: "High Performance",
                description: "Low resource usage, maximum FPS"
              },
              {
                icon: Sparkles,
                title: "Regular Updates",
                description: "Always up-to-date with latest patches"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  )
}
