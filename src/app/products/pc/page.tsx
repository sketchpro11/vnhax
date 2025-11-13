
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
    <div className="min-h-screen bg-gradient-to-b from-white/60 via-white to-white dark:from-black/80 dark:via-[#071019]/40 dark:to-black">
      <HomeHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
              PC Products
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Explore our range of high-performance tools for PC gaming. Each product is crafted for security, speed, and a competitive edge.
            </p>
          </section>

          {/* PRODUCTS */}
          <section className="space-y-16">
            {products.map((product) => (
              <section key={product.name} aria-labelledby={product.name.replace(/\s+/g, '-')}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                  <div>
                    <h2 id={product.name.replace(/\s+/g, '-')} className="text-xl md:text-2xl font-semibold text-foreground capitalize">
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
                        'relative flex flex-col rounded-2xl border bg-white/60 dark:bg-[#071018]/60 p-6 shadow-md hover:shadow-xl transition-shadow duration-250 transform hover:-translate-y-1',
                        plan.popular ? 'ring-2 ring-primary/30 border-transparent' : 'border-border'
                      )}
                      aria-label={`${product.name} - ${plan.name}`}
                    >
                      {/* Popular badge (ribbon style) */}
                      {plan.popular && (
                        <div className="absolute -top-3 right-4">
                          <div className="inline-flex items-center gap-2 bg-primary px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground shadow-sm">
                            <Star className="w-3.5 h-3.5" />
                            POPULAR
                          </div>
                        </div>
                      )}

                      {/* Header */}
                      <header className="mb-4">
                        <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                        <div className="mt-3 flex items-baseline gap-3">
                          <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">{plan.price}</span>
                          <span className="text-sm font-medium text-muted-foreground">{plan.period}</span>
                        </div>
                      </header>

                      {/* Features */}
                      <ul className="flex-1 space-y-3 mt-4" aria-hidden={false}>
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="flex-shrink-0 mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
                              <Check className="w-4 h-4 text-primary" />
                            </span>
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <div className="mt-6">
                        <Button
                          className={cn(
                            'w-full py-3 text-sm font-semibold transition-transform duration-200',
                            plan.popular ? 'bg-primary hover:bg-primary/90' : 'border border-border bg-transparent text-foreground hover:bg-muted/80'
                          )}
                          aria-label={`Purchase ${plan.name}`}
                        >
                          Purchase Now
                        </Button>
                      </div>

                      {/* Footer notes */}
                      <div className="mt-4 text-xs text-muted-foreground">
                        <span>Secure checkout • Instant delivery</span>
                      </div>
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
