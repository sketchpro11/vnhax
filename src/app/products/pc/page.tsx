
'use client'
import React, { useEffect, useMemo, useState } from 'react'
import HomeHeader from '@/app/header'
import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

type PeriodKey = 'day' | 'week' | 'month' | 'admin'
const PERIODS: { key: PeriodKey; label: string }[] = [
  { key: 'day', label: 'Day' },
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
  { key: 'admin', label: 'Admin' },
]

// --- data (prices per period) ---
const products = [
  {
    name: 'VNHAX VIP - bypass',
    description:
      'Top-tier security, enhanced performance and priority support — crafted for competitive players.',
    plans: [
      { name: 'Vnhax Frozen Key', prices: { day: 5, week: 15, month: 30, admin: -1 }, features: ['100% Safe', 'Special Kill Effects', 'ESP & Aimbot', 'One-click setup'] },
      { name: 'Vnhax Week Key', prices: { day: 8, week: 18, month: 35, admin: -1 }, features: ['Low CPU', 'Recoil Control', 'Priority Updates', 'Custom Presets'] },
      { name: 'Vnhax Month Key', prices: { day: 10, week: 25, month: 50, admin: -1 }, popular: true, features: ['All features', 'Dedicated Support', 'Auto Config', 'Hotfixes'] },
    ],
  },
  {
    name: 'Redeye - bypass',
    description:
      'Powerful performance tools centered on security and speed for serious players.',
    plans: [
      { name: 'Redeye Frozen Key', prices: { day: 5, week: 15, month: 30, admin: -1 }, features: ['ESP', 'HWID Spoofer', 'Aimbot', 'Radar'] },
      { name: 'Redeye Week Key', prices: { day: 8, week: 18, month: 35, admin: -1 }, features: ['Auto-Config', 'HUD', '24/7 Support', 'Priority Fixes'] },
      { name: 'Redeye Month Key', prices: { day: 12, week: 30, month: 60, admin: -1 }, popular: true, features: ['Pro Pack', 'Full Support', 'Immediate Updates', 'Low Detection'] },
    ],
  },
  {
    name: 'Anubis - bypass',
    description:
      'Risk-managed rank boosting with smart controls and minimal footprint.',
    plans: [
      { name: 'Anubis Week Key', prices: { day: 6, week: 20, month: 40, admin: -1 }, features: ['Silent Aimbot', 'FOV Circle', 'Skip Knocked', 'Aim Positioning'] },
      { name: 'Anubis Month Key', prices: { day: 10, week: 40, month: 80, admin: -1 }, popular: true, features: ['Custom Smoothing', 'Low CPU', 'Line to Bone', 'Auto Updates'] },
    ],
  },
]

function formatPrice(val: number) {
  if (val < 0) return 'Contact'
  return `$${val}`
}

// small hook: animate numeric count-up (ms)
function useCountUp(target: number | null, duration = 350) {
  const [value, setValue] = useState<number>(target ?? 0)
  useEffect(() => {
    if (target === null || target === undefined) return
    if (target < 0) return
    let start = performance.now()
    const from = value
    const diff = target - from
    const tick = (t: number) => {
      const elapsed = t - start
      const progress = Math.min(1, elapsed / duration)
      setValue(Math.round(from + diff * progress))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  return value
}

export default function PCProductsPage() {
  const [period, setPeriod] = useState<PeriodKey>('month')

  // For layout indicator
  const idx = useMemo(() => PERIODS.findIndex(p => p.key === period), [period])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7fbff] to-white dark:from-[#06070a] dark:to-[#071218]">
      <HomeHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">PC Products</h1>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              Choose billing period — prices update with a sleek animation. Premium & clean.
            </p>
          </section>

          {/* TAPE SWITCHER */}
          <section className="mb-8 flex justify-center">
            <div className="w-full max-w-lg">
              <div className="relative rounded-full bg-muted/30 p-1 shadow-inner">
                {/* sliding track */}
                <div
                  aria-hidden
                  className="absolute top-1 left-1 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 shadow-[0_8px_24px_rgba(59,130,246,0.12)]"
                  style={{ width: `${(100 / PERIODS.length).toFixed(2)}%`, transform: `translateX(${idx * 100}%)`, transition: 'transform 320ms cubic-bezier(.2,.9,.2,1)' }}
                />
                <div className="relative grid grid-cols-4 z-10">
                  {PERIODS.map(p => {
                    const active = p.key === period
                    return (
                      <button
                        key={p.key}
                        onClick={() => setPeriod(p.key)}
                        aria-pressed={active}
                        className={cn(
                          'py-2 px-3 text-sm font-semibold rounded-full transition-colors outline-none',
                          active ? 'text-primary-foreground' : 'text-muted-foreground'
                        )}
                      >
                        {p.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <motion.div
                  key={period}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.26 }}
                  className="inline-flex items-center gap-2 bg-white/90 dark:bg-[#071218]/85 px-4 py-2 rounded-full shadow-sm text-xs"
                >
                  <span className="text-muted-foreground">Showing:</span>
                  <span className="font-semibold text-foreground capitalize">{period}</span>
                </motion.div>
              </div>
            </div>
          </section>

          {/* PRODUCTS GRID */}
          <section className="space-y-12">
            {products.map(product => (
              <section key={product.name} aria-labelledby={product.name.replace(/\s+/g, '-')}>
                <div className="mb-4">
                  <h2 id={product.name.replace(/\s+/g, '-')} className="text-lg md:text-2xl font-semibold text-foreground capitalize">{product.name}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {product.plans.map(plan => {
                    // current numeric price (null if 'Contact')
                    const rawPrice = plan.prices[period] ?? -1
                    const numeric = rawPrice >= 0 ? rawPrice : null
                    const displayCount = useCountUp(numeric, 380)
                    return (
                      <article key={plan.name} className={cn('relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-transform transform hover:-translate-y-1.5')}>
                        {/* diagonal accent */}
                        <div className="absolute -left-12 -top-12 h-36 w-36 bg-gradient-to-tr from-primary/14 to-transparent rotate-45 pointer-events-none" />

                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 bg-white/85 dark:bg-[#061217]/70 backdrop-blur-md">
                          {/* left pane visual */}
                          <div className="p-6 flex flex-col items-center justify-center gap-3 border-b sm:border-b-0 sm:border-r border-border/40">
                            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow">
                              <Star className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-sm font-semibold text-foreground">{plan.name}</div>
                            {plan.popular && <div className="text-xs px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-semibold">POPULAR</div>}
                          </div>

                          {/* right pane content */}
                          <div className="p-6 flex flex-col justify-between gap-4">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>

                                {/* Price pill: animated (scale + fade) and count-up */}
                                <div className="flex items-center">
                                  <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                      key={`${period}-${plan.name}`}
                                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                      animate={{ opacity: 1, y: 0, scale: 1 }}
                                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                                      className={cn('rounded-full px-4 py-2 font-extrabold text-sm tracking-tight shadow-md whitespace-nowrap',
                                        plan.popular ? 'bg-gradient-to-tr from-primary to-primary/80 text-primary-foreground' : 'bg-gray-100 dark:bg-[#0b1720] text-foreground ring-1 ring-border')}
                                    >
                                      <div className="text-lg sm:text-xl">
                                        {numeric === null ? 'Contact' : `$${displayCount}`}
                                      </div>
                                      <div className="text-xs text-muted-foreground capitalize">{period}</div>
                                    </motion.div>
                                  </AnimatePresence>
                                </div>
                              </div>

                              <div className="mt-3 text-xs text-muted-foreground">Secure checkout • Instant delivery</div>

                              <ul className="mt-4 grid grid-cols-1 gap-2">
                                {plan.features.map((f: string, i: number) => (
                                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-primary/10">
                                      <Check className="w-4 h-4 text-primary" />
                                    </span>
                                    <span>{f}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <Button className={cn('w-full py-3 font-semibold', plan.popular ? 'bg-primary hover:bg-primary/95' : 'border border-border bg-transparent hover:bg-muted/80')} aria-label={`Purchase ${plan.name}`}>
                                Purchase
                              </Button>
                            </div>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </section>
        </div>
      </main>
    </div>
  )
}

    