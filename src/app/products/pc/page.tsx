'use client'
import React from 'react'
import HomeHeader from '@/app/header'
import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const products = [
  {
    name: 'VNHAX VIP - bypass',
    description:
      'VNHAX VIP provides exclusive features for advanced gameplay, offering top-tier security, enhanced performance, and priority support for a premium gaming experience.',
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
          'Low Resource Usage',
        ],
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
          'Low Resource Usage',
        ],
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
          'Priority Updates & Hotfixes',
        ],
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
          'Priority Updates & Hotfixes',
        ],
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
          'Customizable Aim Smoothing',
        ],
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
          'Customizable Aim Smoothing',
        ],
      },
    ],
  },
]

export default function PCProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7fbff] to-white dark:from-[#05060a] dark:to-[#071018]">
      <HomeHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">PC Products</h1>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              Handpicked plans designed for performance, privacy, and instant access — polished UI & clear choices.
            </p>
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
                        'relative flex flex-col overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-2',
                        plan.popular ? 'ring-2 ring-primary/30' : ''
                      )}
                      aria-label={`${product.name} - ${plan.name}`}
                    >
                      {/* Left color accent */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/60"></div>

                      {/* Top decorative curve */}
                      <div className="absolute -top-10 right-0 w-40 h-40 rounded-bl-full opacity-10 bg-gradient-to-tr from-primary to-transparent pointer-events-none"></div>

                      {/* Card body */}
                      <div className="relative z-10 bg-white/80 dark:bg-[#061218]/70 backdrop-blur-sm p-6 sm:p-8 flex-1 flex flex-col">
                        {/* Header row: icon + title + price pill */}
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

                          {/* Price vertical badge */}
                          <div className={cn(
                            'text-right rounded-full px-3 py-2 font-extrabold text-sm tracking-tight',
                            plan.popular ? 'bg-gradient-to-tr from-primary to-primary/80 text-primary-foreground shadow-md' : 'bg-gray-50 dark:bg-[#0b1720] text-foreground ring-1 ring-border'
                          )}>
                            <div className="text-xl sm:text-2xl">{plan.price}</div>
                            <div className="text-xs font-medium text-muted-foreground">{plan.period}</div>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="my-4 h-px bg-border/70"></div>

                        {/* Features grid */}
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 flex-1">
                          {plan.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
                                <Check className="w-4 h-4 text-primary" />
                              </div>
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        {/* CTA + small notes */}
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

                      {/* Popular ribbon diagonal */}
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
