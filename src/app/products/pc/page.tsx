
'use client'
import React, { useMemo, useState } from 'react'
import HomeHeader from '@/app/header'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PeriodKey = 'day' | 'week' | 'month' | 'admin'

const products = [
  {
    id: 'vnhax',
    name: 'VNHAX VIP',
    category: 'Premium Bypass',
    logo: 'https://i.postimg.cc/LX9qtnFV/5A40F9.png',
    accent: 'from-purple-500 to-pink-500',
    features: [
      'Dedicated Support',
      'Auto Updates',
      'Low Resource Usage',
      'Integrated Emulator Bypass',
      'Easy One-Click Setup'
    ],
    plans: {
      day: { price: '$5', label: '24 Hours' },
      week: { price: '$15', label: '7 Days' },
      month: { price: '$30', label: '30 Days', popular: true, discount: 0 },
      admin: { price: 'Contact', label: 'Custom' }
    }
  },
  {
    id: 'redeye',
    name: 'Redeye',
    category: 'Performance Boost',
    logo: 'https://i.postimg.cc/cJ4gYvSt/5A40F9-2.png',
    accent: 'from-cyan-500 to-blue-500',
    features: ['Priority Updates', 'Low Detection', 'Aimbot & Recoil Control', 'Radar'],
    plans: {
      day: { price: '$5', label: '24 Hours' },
      week: { price: '$15', label: '7 Days' },
      month: { price: '$30', label: '30 Days', popular: true, discount: 0 },
      admin: { price: 'Contact', label: 'Custom' }
    }
  },
  {
    id: 'anubis',
    name: 'Anubis',
    category: 'Rank Booster',
    logo: 'https://i.postimg.cc/PJ8dYjJm/5A40F9-1.png',
    accent: 'from-emerald-400 to-cyan-400',
    features: ['Silent Aimbot', 'FOV Circle', 'Skip Knocked', 'Custom Smoothing'],
    plans: {
      day: { price: '$6', label: '24 Hours' },
      week: { price: '$20', label: '7 Days' },
      month: { price: '$40', label: '30 Days', popular: true, discount: 0 },
      admin: { price: 'Contact', label: 'Custom' }
    }
  }
]

function parseNumeric(price: string | number | undefined) {
  if (price == null) return null
  const n = Number(String(price).replace(/[^0-9.-]+/g, ''))
  return Number.isFinite(n) ? n : null
}

/** quick JSON-LD generator for SEO (basic) */
function generateJsonLd(productsData: typeof products) {
  const items = productsData.map((p) => {
    const offers = Object.entries(p.plans).map(([k, v]: any) => ({
      '@type': 'Offer',
      'sku': `${p.id}-${k}`,
      'price': (parseNumeric(v.price) ?? 0).toString(),
      'priceCurrency': 'USD',
      'availability': 'http://schema.org/InStock',
      'url': `https://yourdomain.com/products/${p.id}#${k}`
    }))
    return {
      '@type': 'Product',
      'name': p.name,
      'image': [p.logo],
      'description': `${p.category} — ${p.features.join(', ')}`,
      'offers': offers
    }
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': items.map((it, i) => ({ '@type': 'ListItem', 'position': i + 1, 'item': it }))
  }
}

export default function PCProductsPage() {
  const [openProduct, setOpenProduct] = useState<string | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey | null>(null)
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState<{ code: string; discountPercent: number } | null>(null)

  const active = products.find((p) => p.id === openProduct) ?? null
  const activePlan = active && selectedPeriod ? (active.plans as any)[selectedPeriod] : null

  const applyPromo = () => {
    if (promo.trim().toLowerCase() === 'save40') {
      setPromoApplied({ code: 'save40', discountPercent: 40 })
    } else if (promo.trim().toLowerCase() === 'save10') {
      setPromoApplied({ code: 'save10', discountPercent: 10 })
    } else {
      setPromoApplied(null)
    }
  }

  const numericPrice = activePlan ? parseNumeric(activePlan.price) : null
  const total = numericPrice != null ? numericPrice : 0
  const discounted = promoApplied ? +(total * (1 - promoApplied.discountPercent / 100)).toFixed(2) : total

  const jsonLd = useMemo(() => JSON.stringify(generateJsonLd(products)), [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#061022] via-[#071427] to-[#07121a] text-white">
      <HomeHeader />

      {/* JSON-LD for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2">PC Products</h1>
            <p className="max-w-2xl mx-auto text-sm text-muted">Click a product to open the detailed plan panel. Choose Frozen / Weekly / Monthly / Admin inside the expanded panel.</p>
          </header>

          <section aria-label="Products list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 auto-rows-fr">
            {products.map((p) => (
              <article key={p.id} className="relative rounded-2xl border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),rgba(255,255,255,0.005))] p-6 shadow-md flex flex-col justify-between min-h-[240px]" itemScope itemType="http://schema.org/Product">
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <img src={p.logo} alt={`${p.name} logo`} className="w-10 h-10 object-contain" />
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold" itemProp="name">{p.name}</h2>
                      <p className="text-xs text-muted mt-1" itemProp="description">{p.category}</p>
                    </div>

                    <div className="ml-auto">
                      <div className="text-xs px-3 py-1 rounded-full bg-white/6 text-white/90">{p.id === 'vnhax' ? 'Most Advanced' : p.id === 'redeye' ? 'Best Value' : 'New'}</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted mt-4">{p.features.slice(0, 3).join(' • ')}</p>

                  <div className="mt-5">
                    <div className="flex gap-2 bg-white/3 p-1 rounded-full inline-flex" role="tablist" aria-label={`Quick plan choose for ${p.name}`}>
                      {(['day', 'week', 'month', 'admin'] as PeriodKey[]).map((key) => (
                        <button
                          key={key}
                          onClick={() => { setOpenProduct(p.id); setSelectedPeriod(key) }}
                          className="px-3 py-2 rounded-full text-xs font-semibold bg-transparent hover:bg-white/4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          aria-label={`Select ${key}`}
                        >
                          {key === 'day' ? 'Frozen' : key === 'week' ? 'Weekly' : key === 'month' ? 'Monthly' : 'Admin'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="text-sm text-muted">No plan selected</div>
                  <div>
                    <button onClick={() => { setOpenProduct(p.id); setSelectedPeriod(null) }} className="px-4 py-2 rounded-lg bg-white/6 hover:bg-white/8 text-sm font-semibold" aria-label={`Open ${p.name} details`}>View</button>
                  </div>
                </div>

                {/* microdata offers for SEO - list each plan as offers */}
                <meta itemProp="brand" content="VNHAX" />
                <div style={{ display: 'none' }}>
                  {(Object.entries(p.plans) as any).map(([k, v]: any) => (
                    <div key={k} itemProp="offers" itemScope itemType="http://schema.org/Offer">
                      <meta itemProp="sku" content={`${p.id}-${k}`} />
                      <meta itemProp="price" content={`${parseNumeric(v.price) ?? ''}`} />
                      <meta itemProp="priceCurrency" content="USD" />
                      <link itemProp="availability" href="http://schema.org/InStock" />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>

          {/* Expanded center panel (reference middle card) */}
          <section aria-hidden={!active} className={cn('relative z-20', !active && 'pointer-events-none opacity-0')}>
            <div className="mx-auto max-w-4xl">
              {active && (
                <div className="relative">
                  {/* subtle radial glow behind */}
                  <div className="absolute -inset-x-6 -top-24 -z-10 flex justify-center">
                    <div style={{ width: 680, height: 220, background: 'radial-gradient(closest-side, rgba(124,58,237,0.12), rgba(6,182,212,0.02), transparent)', filter: 'blur(40px)' }} />
                  </div>

                  <article className="rounded-2xl overflow-hidden border border-white/6 backdrop-blur-lg bg-gradient-to-b from-black/60 to-black/40 p-6 shadow-2xl" aria-labelledby={`${active.id}-panel-title`} role="region">
                    <header className="mb-4">
                      <h3 id={`${active.id}-panel-title`} className="text-xl font-bold">{active.name} — <span className="text-sm font-medium text-muted">{active.category}</span></h3>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* left column */}
                      <div className="p-4">
                        <ul className="space-y-3" aria-label={`${active.name} features`}>
                          {active.features.map((f, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400" aria-hidden><Check className="w-4 h-4" /></span>
                              <span className="text-sm">{f}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-6 text-sm text-muted">Unlimited screener features included with selected plan.</p>
                      </div>

                      {/* right column */}
                      <div className="p-4">
                        <h4 className="text-base font-semibold mb-3">Choose a plan</h4>

                        {/* plan tiles grid */}
                        <div className="grid grid-cols-2 gap-3">
                          {(['day', 'week', 'month', 'admin'] as PeriodKey[]).map((k) => {
                            const plan = (active.plans as any)[k]
                            const numeric = parseNumeric(plan.price)
                            const isPopular = plan.popular
                            return (
                              <button
                                key={k}
                                onClick={() => setSelectedPeriod(k)}
                                aria-pressed={selectedPeriod === k}
                                className={cn(
                                  'flex flex-col items-start gap-2 p-3 rounded-lg border transition-shadow',
                                  selectedPeriod === k ? 'bg-gradient-to-br from-white/10 to-white/6 border-transparent shadow-lg' : 'bg-white/3 border-white/6 hover:shadow-md'
                                )}
                                aria-label={`Select ${k} plan`}
                              >
                                <div className="flex items-center justify-between w-full">
                                  <div className="text-sm font-semibold">{k === 'day' ? '1 month' : k === 'week' ? '3 months' : k === 'month' ? '6 months' : '1 year'}</div>
                                  {isPopular && <div className="text-xs px-2 py-0.5 rounded-full bg-yellow-400 text-black font-bold">BEST</div>}
                                </div>

                                <div className="mt-1">
                                  <div className="text-2xl font-extrabold">{numeric == null ? plan.price : plan.price}</div>
                                  <div className="text-xs text-muted mt-1">{plan.label}</div>
                                </div>
                              </button>
                            )
                          })}
                        </div>

                        {/* promo banner - fixed: countdown inside banner */}
                        <div className="mt-4 rounded-lg overflow-hidden border border-white/6 bg-[#2b2410]/30">
                          <div className="px-4 py-5 bg-gradient-to-r from-yellow-400/8 to-yellow-300/6 flex items-center justify-between gap-4">
                            <div>
                              <div className="text-3xl font-extrabold -mb-1">-40%</div>
                              <div className="text-sm text-muted">Loyal user special discount — limited!</div>
                            </div>

                            {/* countdown / small boxes — now inside banner */}
                            <div className="flex items-center gap-2">
                              {['2','4','0','0'].map((d, idx) => (
                                <div key={idx} className="w-8 h-8 rounded bg-black/60 border border-white/8 flex items-center justify-center text-sm font-semibold">
                                  {d}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* promo code & totals */}
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                          <input aria-label="Promocode input" className="col-span-2 px-3 py-2 rounded-lg bg-white/5 border border-white/6 text-sm" placeholder="Promocode" value={promo} onChange={(e) => setPromo(e.target.value)} />
                          <button onClick={applyPromo} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500">Apply</button>

                          <div className="col-span-3 flex items-center justify-between mt-3">
                            <div className="text-sm text-muted">Total</div>
                            <div className="text-xl font-extrabold">${discounted.toFixed(2)}</div>
                          </div>

                          <div className="col-span-3 mt-3 flex gap-3">
                            <button onClick={() => { /* trigger checkout */ }} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 font-bold text-black" aria-label="Pay now">Pay</button>
                            <button onClick={() => { setOpenProduct(null); setSelectedPeriod(null); setPromo(''); setPromoApplied(null) }} className="py-3 px-4 rounded-xl border border-white/6">Close</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              )}
            </div>
          </section>

          {/* features & CTA */}
          <section className="mt-10 bg-white/4 backdrop-blur-sm border border-white/6 rounded-3xl p-6 sm:p-8" aria-label="Why choose us">
            <div className="max-w-4xl mx-auto text-center mb-4">
              <h2 className="text-2xl font-bold">Why choose our tools?</h2>
              <p className="text-sm text-muted mt-2">Designed for pro gamers — secure, fast, and elegantly styled.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-3"><h3 className="font-semibold">100% Undetected</h3><p className="text-xs text-muted mt-1">Advanced bypass tech</p></div>
              <div className="text-center p-3"><h3 className="font-semibold">High Performance</h3><p className="text-xs text-muted mt-1">Low CPU & fast</p></div>
              <div className="text-center p-3"><h3 className="font-semibold">Secure</h3><p className="text-xs text-muted mt-1">Regular updates</p></div>
              <div className="text-center p-3"><h3 className="font-semibold">Easy to use</h3><p className="text-xs text-muted mt-1">One-click setup</p></div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
