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

// ---------- Data (prices kept as strings here for display simplicity) ----------
const products = [
  {
    name: 'VNHAX VIP - bypass',
    description:
      'Top-tier security, enhanced performance and priority support — crafted for competitive players.',
    plans: [
      { name: 'Frozen Key', prices: { day: '$5', week: '$15', month: '$30', admin: 'Contact' }, features: ['100% Safe', 'Special Kill Effects', 'ESP & Aimbot', 'One-click setup'] },
      { name: 'Week Key', prices: { day: '$8', week: '$18', month: '$35', admin: 'Contact' }, features: ['Low CPU', 'Recoil Control', 'Priority Updates', 'Custom Presets'] },
      { name: 'Month Key', prices: { day: '$10', week: '$25', month: '$50', admin: 'Contact' }, popular: true, features: ['All features', 'Dedicated Support', 'Auto Config', 'Hotfixes'] },
    ],
  },
  {
    name: 'Redeye - bypass',
    description:
      'Powerful performance tools centered on security and speed for serious players.',
    plans: [
      { name: 'Frozen Key', prices: { day: '$5', week: '$15', month: '$30', admin: 'Contact' }, features: ['ESP', 'HWID Spoofer', 'Aimbot', 'Radar'] },
      { name: 'Week Key', prices: { day: '$8', week: '$18', month: '$35', admin: 'Contact' }, features: ['Auto-Config', 'HUD', '24/7 Support', 'Priority Fixes'] },
      { name: 'Month Key', prices: { day: '$12', week: '$30', month: '$60', admin: 'Contact' }, popular: true, features: ['Pro Pack', 'Full Support', 'Immediate Updates', 'Low Detection'] },
    ],
  },
  {
    name: 'Anubis - bypass',
    description:
      'Risk-managed rank boosting with smart controls and minimal footprint.',
    plans: [
      { name: 'Week Key', prices: { day: '$6', week: '$20', month: '$40', admin: 'Contact' }, features: ['Silent Aimbot', 'FOV Circle', 'Skip Knocked', 'Aim Positioning'] },
      { name: 'Month Key', prices: { day: '$10', week: '$40', month: '$80', admin: 'Contact' }, popular: true, features: ['Custom Smoothing', 'Low CPU', 'Line to Bone', 'Auto Updates'] },
    ],
  },
]

// ---------- Small helper: parse numeric (for a soft count-up visual) ----------
function parseNumeric(price: string) {
  if (!price) return null
  if (price.toLowerCase() === 'contact') return null
  const n = Number(price.replace(/[^0-9.-]+/g, ''))
  return Number.isFinite(n) ? n : null
}

// ---------- Hook: optional count-up (respects prefers-reduced-motion) ----------
function useCountUp(target: number | null, duration = 380) {
  const [value, setValue] = useState<number | null>(target)
  useEffect(() => {
    if (target === null) {
      setValue(null)
      return
    }
    // prefer reduced motion
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setValue(target)
      return
    }
    const start = performance.now()
    const from = value ?? 0
    const diff = target - from
    let raf = 0
    function step(now: number) {
      const t = Math.min(1, (now - start) / duration)
      const current = Math.round(from + diff * t)
      setValue(current)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  return value
}

// ---------- Component ----------
export default function PCProductsPage() {
  const [period, setPeriod] = useState<PeriodKey>('month')
  const periodIndex = useMemo(() => PERIODS.findIndex(p => p.key === period), [period])

  // keyboard navigation for switcher (Left / Right)
  function handleSwitcherKey(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (periodIndex + 1) % PERIODS.length
      setPeriod(PERIODS[next].key)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = (periodIndex - 1 + PERIODS.length) % PERIODS.length
      setPeriod(PERIODS[prev].key)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6fbff] to-white dark:from-[#03050a] dark:to-[#061018]">
      <HomeHeader />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">PC Products</h1>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              Choose a billing period — prices update in place with subtle motion for clarity.
            </p>
          </section>

          {/* TAPE SWITCHER */}
          <section className="mb-10 flex justify-center" aria-label="Billing period switcher">
            <div className="w-full max-w-xl">
              <div
                role="tablist"
                aria-label="Billing periods"
                tabIndex={0}
                onKeyDown={handleSwitcherKey}
                className="relative bg-muted/10 dark:bg-white/6 rounded-full p-1 shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {/* sliding indicator */}
                <motion.div
                  layout
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  className="absolute top-1 left-1 h-9 rounded-full bg-gradient-to-r from-primary to-primary/75 shadow-[0_8px_24px_rgba(59,130,246,0.12)]"
                  style={{ width: `${100 / PERIODS.length}%`, transform: `translateX(${periodIndex * 100}%)` }}
                  aria-hidden
                />
                <div className="relative z-10 grid grid-cols-4">
                  {PERIODS.map((p) => {
                    const isActive = p.key === period
                    return (
                      <button
                        key={p.key}
                        role="tab"
                        aria-selected={isActive}
                        aria-pressed={isActive}
                        onClick={() => setPeriod(p.key)}
                        className={cn(
                          'py-2 px-3 text-sm font-semibold rounded-full z-10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/30',
                          isActive ? 'text-primary-foreground' : 'text-muted-foreground'
                        )}
                      >
                        {p.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* floating caption */}
              <div className="mt-4 flex justify-center">
                <motion.div
                  key={period}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.26 }}
                  className="inline-flex items-center gap-3 bg-white/90 dark:bg-[#071218]/90 px-4 py-2 rounded-full shadow-sm text-xs"
                >
                  <span className="text-muted-foreground">Pricing:</span>
                  <span className="font-semibold text-foreground capitalize">{period}</span>
                </motion.div>
              </div>
            </div>
          </section>

          {/* PRODUCTS GRID */}
          <section className="space-y-12">
            {products.map((product) => (
              <section key={product.name} aria-labelledby={product.name.replace(/\s+/g, '-')}>
                <div className="mb-4">
                  <h2 id={product.name.replace(/\s+/g, '-')} className="text-lg md:text-2xl font-semibold text-foreground capitalize">{product.name}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {product.plans.map((plan) => {
                    const raw = plan.prices[period]
                    const numeric = parseNumeric(String(raw))
                    const displayNumber = useCountUp(numeric, 360) // will be null if Contact
                    return (
                      <article
                        key={plan.name}
                        className={cn(
                          'relative rounded-2xl overflow-hidden shadow-md transition-transform duration-250 hover:shadow-xl hover:-translate-y-1',
                          plan.popular ? 'ring-2 ring-primary/30' : ''
                        )}
                        aria-label={`${product.name} ${plan.name}`}
                      >
                        {/* decorative diagonal accent */}
                        <div className="absolute -left-12 -top-12 h-36 w-36 bg-gradient-to-tr from-primary/12 to-transparent rotate-45 pointer-events-none" />

                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 bg-white/90 dark:bg-[#061218]/70 backdrop-blur-sm">
                          {/* left visual / stacked on mobile */}
                          <div className="p-6 flex flex-col items-center justify-center gap-3 border-b sm:border-b-0 sm:border-r border-border/40">
                            <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-sm">
                              <Star className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-sm font-semibold text-foreground text-center">{plan.name}</div>
                            {plan.popular && (
                              <div className="text-xs mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-semibold">POPULAR</div>
                            )}
                          </div>

                          {/* right content */}
                          <div className="p-6 flex flex-col justify-between gap-4">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>

                                {/* price badge with animated presence; aria-live to announce change */}
                                <div aria-live="polite" className="flex items-center">
                                  <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                      key={`${period}-${plan.name}`}
                                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                                      animate={{ opacity: 1, y: 0, scale: 1 }}
                                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                                      className={cn(
                                        'rounded-full px-4 py-2 font-extrabold text-sm tracking-tight shadow-md whitespace-nowrap',
                                        plan.popular ? 'bg-gradient-to-tr from-primary to-primary/80 text-primary-foreground' : 'bg-gray-100 dark:bg-[#0b1720] text-foreground ring-1 ring-border'
                                      )}
                                    >
                                      <div className="text-lg sm:text-xl">
                                        {/* if numeric, show animated number else show Contact */}
                                        {numeric === null ? raw : (displayNumber !== null ? `$${displayNumber}` : raw)}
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

                            <div className="flex gap-3">
                              <Button
                                className={cn('flex-1 py-3 font-semibold', plan.popular ? 'bg-primary hover:bg-primary/95' : 'border border-border bg-transparent hover:bg-muted/80')}
                                aria-label={`Purchase ${plan.name}`}
                              >
                                Purchase
                              </Button>

                              <button
                                type="button"
                                className="hidden sm:inline-flex items-center justify-center px-4 py-3 rounded-md text-sm font-medium border border-border bg-transparent hover:bg-muted/80 text-foreground"
                                aria-label={`Details for ${plan.name}`}
                                onClick={() => {
                                  // placeholder: open details modal / route
                                  // console.log('Open details for', plan.name)
                                }}
                              >
                                Details
                              </button>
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
