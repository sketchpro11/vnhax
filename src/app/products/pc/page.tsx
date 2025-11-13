
'use client'

import React, { useState } from 'react'
import HomeHeader from '@/app/header'
import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

// Enhanced product data with prices per period
const products = [
  {
    name: 'VNHAX VIP - bypass',
    description:
      'VNHAX VIP provides exclusive features for advanced gameplay, offering top-tier security, enhanced performance, and priority support for a premium gaming experience.',
    plans: [
      {
        name: 'Vnhax Frozen Key',
        prices: { day: '$5', week: '$15', month: '$30', admin: 'Contact' },
        features: [
          '100% Safe & Secure',
          'Special Kill Effects',
          'Best Recoil Control',
          'ESP, Skins & Aimbot',
          'Integrated Emulator Bypass',
          'Easy One-Click Setup',
          'Regular Undetected Updates',
          'Low Resource Usage',
        ],
      },
      {
        name: 'Vnhax Week Key',
        prices: { day: '$8', week: '$18', month: '$35', admin: 'Contact' },
        features: [
          '100% Safe & Secure',
          'Special Kill Effects',
          'Best Recoil Control',
          'ESP, Skins & Aimbot',
          'Integrated Emulator Bypass',
          'Easy One-Click Setup',
          'Regular Undetected Updates',
          'Low Resource Usage',
        ],
      },
      {
        name: 'Vnhax Month Key',
        popular: true,
        prices: { day: '$10', week: '$25', month: '$50', admin: 'Contact' },
        features: [
          '100% Safe & Secure',
          'Special Kill Effects',
          'Best Recoil Control',
          'ESP, Skins & Aimbot',
          'Integrated Emulator Bypass',
          'Easy One-Click Setup',
          'Regular Undetected Updates',
          'Low Resource Usage',
        ],
      },
    ],
  },
  {
    name: 'Redeye - bypass',
    description:
      'Redeye offers powerful tools for boosting your performance in games, ensuring enhanced gameplay with a focus on security, speed, and efficiency.',
    plans: [
      {
        name: 'Redeye Frozen Key',
        prices: { day: '$5', week: '$15', month: '$30', admin: 'Contact' },
        features: [
          'Players, Bots & Airdrop ESP',
          'HWID Spoofer & Emulator Bypass',
          'Aimbot & Recoil Control',
          'Radar & Item Visuals',
          '24/7 Dedicated Support',
          'Intuitive HUD',
          'Auto-Config Presets',
          'Priority Updates & Hotfixes',
        ],
      },
      {
        name: 'Redeye Week Key',
        prices: { day: '$8', week: '$18', month: '$35', admin: 'Contact' },
        features: [
          'Players, Bots & Airdrop ESP',
          'HWID Spoofer & Emulator Bypass',
          'Aimbot & Recoil Control',
          'Radar & Item Visuals',
          '24/7 Dedicated Support',
          'Intuitive HUD',
          'Auto-Config Presets',
          'Priority Updates & Hotfixes',
        ],
      },
      {
        name: 'Redeye Month Key',
        popular: true,
        prices: { day: '$12', week: '$30', month: '$60', admin: 'Contact' },
        features: [
          'Players, Bots & Airdrop ESP',
          'HWID Spoofer & Emulator Bypass',
          'Aimbot & Recoil Control',
          'Radar & Item Visuals',
          '24/7 Dedicated Support',
          'Intuitive HUD',
          'Auto-Config Presets',
          'Priority Updates & Hotfixes',
        ],
      },
    ],
  },
  {
    name: 'Anubis - bypass',
    description:
      'Anubis Boost enhances your PUBG rank with safe and secure gameplay, ensuring a smooth and risk-free experience while climbing the ranks.',
    plans: [
      {
        name: 'Anubis Week Key',
        prices: { day: '$6', week: '$20', month: '$40', admin: 'Contact' },
        features: [
          'Silent Aimbot',
          'Aimbot FOV value',
          'Draw FOV as Circle',
          'Skip Knocked Enemies',
          'Show Current Aim Position',
          'Draw Line to Target Bone',
          'Low CPU Usage',
          'Customizable Aim Smoothing',
        ],
      },
      {
        name: 'Anubis Month Key',
        popular: true,
        prices: { day: '$10', week: '$40', month: '$80', admin: 'Contact' },
        features: [
          'Silent Aimbot',
          'Aimbot FOV value',
          'Draw FOV as Circle',
          'Skip Knocked Enemies',
          'Show Current Aim Position',
          'Draw Line to Target Bone',
          'Low CPU Usage',
          'Customizable Aim Smoothing',
        ],
      },
    ],
  },
]

const PERIODS: { key: PeriodKey; label: string }[] = [
  { key: 'day', label: 'Day' },
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
  { key: 'admin', label: 'Admin' },
]

type PeriodKey = 'day' | 'week' | 'month' | 'admin'

export default function PCProductsPage() {
  const [period, setPeriod] = useState<PeriodKey>('month')

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7fbff] to-white dark:from-[#05060a] dark:to-[#071018]">
      <HomeHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">PC Products</h1>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              Handpicked plans designed for performance, privacy, and instant access — polished UI & clear choices.
            </p>
          </section>

          {/* Tape switcher */}
          <section className="mb-10">
            <div className="max-w-md mx-auto">
              <div className="relative bg-muted/40 dark:bg-[#0b1220]/60 rounded-full p-1 shadow-inner">
                {/* Animated indicator */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center justify-start pl-1">
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      className="bg-gradient-to-tr from-primary to-primary/80 rounded-full"
                      style={{ width: `${100 / PERIODS.length}%`, height: '38px' }}
                      animate={{ x: `${PERIODS.findIndex((p) => p.key === period) * (100 / PERIODS.length)}%` }}
                    />
                  </div>

                  <div className="relative grid grid-cols-4 gap-1">
                    {PERIODS.map((p) => {
                      const idx = PERIODS.findIndex((pp) => pp.key === p.key)
                      const isActive = p.key === period

                      return (
                        <button
                          key={p.key}
                          onClick={() => setPeriod(p.key)}
                          className={cn(
                            'relative z-10 py-2 px-2 text-sm font-semibold transition-colors rounded-full',
                            isActive ? 'text-primary-foreground' : 'text-muted-foreground'
                          )}
                          aria-pressed={isActive}
                        >
                          {p.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Floating price preview */}
                <div className="mt-4 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={period}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.28 }}
                      className="inline-flex items-baseline gap-2 rounded-full bg-white/90 dark:bg-[#071018]/80 px-4 py-2 shadow-md"
                    >
                      <span className="text-xs text-muted-foreground">Showing prices for</span>
                      <span className="text-sm font-semibold text-foreground capitalize">{period}</span>
                      <span className="text-xs text-muted-foreground">mode</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* Product groups */}
          <section className="space-y-14">
            {products.map((product) => (
              <section key={product.name} aria-labelledby={product.name.replace(/\s+/g, '-')}> 
                <div className="flex items-center justify-between mb-6 gap-4">
                  <div>
                    <h2 id={product.name.replace(/\s+/g, '-')} className="text-lg md:text-2xl font-semibold text-foreground capitalize">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground max-w-xl">{product.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {product.plans.map((plan) => (
                    <article
                      key={plan.name}
                      className={cn(
                        'relative flex flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-2',
                        plan.popular ? 'ring-2 ring-primary/30' : 'ring-1 ring-border/60'
                      )}
                      aria-label={`${product.name} - ${plan.name}`}
                    >
                      {/* Left accent */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/60"></div>

                      {/* Card body */}
                      <div className="relative z-10 bg-white/85 dark:bg-[#061218]/70 backdrop-blur-sm p-6 sm:p-8 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 ring-1 ring-primary/10">
                              <div className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white dark:bg-[#071018] shadow-sm">
                                <Star className="w-4 h-4 text-primary" />
                              </div>
                            </div>

                            <div>
                              <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>
                              <p className="text-xs text-muted-foreground mt-1 hidden sm:block">Best for players who want reliable performance.</p>
                            </div>
                          </div>

                          {/* Animated price badge */}
                          <div className="flex items-center">
                            <AnimatePresence mode="wait" initial={false}>
                              <motion.div
                                key={period + plan.name}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 8 }}
                                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                                className={cn(
                                  'rounded-full px-4 py-2 font-extrabold text-sm tracking-tight shadow-md',
                                  plan.popular
                                    ? 'bg-gradient-to-tr from-primary to-primary/80 text-primary-foreground'
                                    : 'bg-gray-50 dark:bg-[#0b1720] text-foreground ring-1 ring-border'
                                )}
                              >
                                <div className="text-xl sm:text-2xl">{plan.prices[period]}</div>
                                <div className="text-xs font-medium text-muted-foreground capitalize">{period}</div>
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </div>

                        <div className="my-4 h-px bg-border/70"></div>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 flex-1">
                          {plan.features.map((feature: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
                                <Check className="w-4 h-4 text-primary" />
                              </div>
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <Button
                            className={cn(
                              'w-full sm:w-auto px-5 py-2.5 font-semibold transition-transform duration-200',
                              plan.popular ? 'bg-primary hover:bg-primary/95' : 'border border-border bg-transparent hover:bg-muted/80'
                            )}
                            aria-label={`Purchase ${plan.name}`}
                          >
                            Purchase Now
                          </Button>

                          <div className="text-xs text-muted-foreground text-center sm:text-right">
                            <div>Secure checkout • Instant delivery</div>
                          </div>
                        </div>
                      </div>

                      {plan.popular && (
                        <div className="absolute top-3 left-0 -translate-x-1/2">
                          <div className="rotate-12 inline-flex items-center gap-2 bg-primary px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground shadow-sm">
                            <Star className="w-3.5 h-3.5" />
                            MOST POPULAR
                          </div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </section>
        </div>
      </main>
    </div>
  )
}
