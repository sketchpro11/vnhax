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

const PlanTile = ({ plan, isSelected, onClick }) => {
  const isDiscounted = plan.price !== plan.discounted;
  const isContactTile = plan.type === 'contact'; // Check for contact type
  const isComingSoon = plan.type === 'coming_soon'; // Check for coming soon type
  const isPricePlan = plan.type === 'price' || (!isContactTile && !isComingSoon); // Default to price if type is missing/generic
  
  // Custom logic to determine discount tag color based on the user's image (10% blue, 20% purple/primary)
  const discountValue = plan.discount.replace('%', '');
  const is10Percent = discountValue === '10' || discountValue === '13'; 

  const handleClick = () => {
    if (isContactTile && plan.link) {
      // If it's the contact tile, open the link in a new tab
      window.open(plan.link, '_blank');
    }
    // Only allow selection if it's not "Coming Soon"
    if (!isComingSoon) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick} // Use custom handler for navigation/selection
      disabled={isComingSoon} // Disable button if coming soon
      className={cn(
        'relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg transition-all duration-200 text-left w-full h-full text-center',
        // Dark theme card styling matching the image
        isComingSoon
          ? 'bg-[#1a1a1a]/50 border border-[#2b2b2b]/50 cursor-not-allowed' // Coming Soon disabled state
          : isSelected
          ? 'ring-2 ring-blue-600 border-blue-600 bg-[#1a1a1a]' // Selected state
          : 'bg-[#1a1a1a] hover:bg-[#1f1f1f] border border-[#2b2b2b] hover:border-[#3b3b3b]' // Default state
      )}
    >
      {/* Discount Tag (Only for price tiles with discount) */}
      {plan.discount && isPricePlan && (
         <div 
           className={cn(
             "absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 text-[10px] font-bold px-2 py-0.5 rounded-full text-white",
             is10Percent ? 'bg-blue-600' : 'bg-purple-600' // Using explicit colors matching the image
           )}
         >
          -{plan.discount}
        </div>
      )}

      {/* Content for Contact Tile */}
      {isContactTile ? (
        <>
          {/* Apply Space Grotesk here */}
          <div className="text-xl font-bold uppercase tracking-wider text-blue-500 font-space-grotesk">{plan.period}</div>
          <div className="text-xs text-white/60 mt-1">Custom/Lifetime Key</div>
        </>
      ) : isComingSoon ? (
        // Content for Coming Soon Tile (Now showing N/A)
        <>
          <div className="text-sm font-semibold text-white/40 mb-1">
            {plan.period}
          </div>
          {/* Apply Space Grotesk here */}
          <div className="text-xl font-extrabold text-white/40 -mt-0.5 font-space-grotesk">
            N/A
          </div>
        </>
      ) : (
        // Content for Pricing Tile
        <>
          {/* Duration/Period Text (Now simplified name: Frozen, Week, Month, Admin) */}
          <div className="text-sm font-semibold text-white/70 mb-1">
            {plan.period}
          </div>
          
          {/* Original Price (Strikethrough) - Moved UP - Apply Space Grotesk here */}
          {isDiscounted && (
            <div className="text-xs line-through text-white/50 font-space-grotesk">
              {plan.price}
            </div>
          )}
          
          {/* Discounted Price (Big) - Apply Space Grotesk here */}
          <div className="text-2xl sm:text-3xl font-extrabold text-white -mt-0.5 font-space-grotesk">
            {plan.discounted}
          </div>
        </>
      )}
    </button>
  );
};


export default function PCProductsPage() {
    const [openProduct, setOpenProduct] = useState<string | null>(products[0].id)
    const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey | null>('month')
  
    const active = products.find((p) => p.id === openProduct) ?? null
    const activePlan = active && selectedPeriod ? (active.plans as any)[selectedPeriod] : null
  
    const numericPrice = activePlan ? parseNumeric(activePlan.price) : null
    const total = numericPrice != null ? numericPrice : 0
    const discounted = total

    const jsonLd = useMemo(() => JSON.stringify(generateJsonLd(products)), [])
  
    return (
      <div className="relative min-h-screen bg-black text-white">
        <div className="absolute inset-0 -z-20 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>
        <div className="pointer-events-none absolute inset-0 -z-10 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)]">
            <svg
                width="1512"
                height="1714"
                viewBox="0 0 1512 1714"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2 "
            >
                <g clipPath="url(#clip0_143_13)">
                    <g filter="url(#filter0_f_143_13)">
                        <path
                            d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                            fill="currentColor"
                            className="text-foreground/10"
                        ></path>
                    </g>
                </g>
                <defs>
                    <filter
                        id="filter0_f_143_13"
                        x="-595.645"
                        y="38"
                        width="1902.26"
                        height="1213.13"
                        filterUnits="userSpaceOnUse"
                        colorInterpolationFilters="sRGB"
                    >
                        <feFlood
                            floodOpacity="0"
                            result="BackgroundImageFix"
                        ></feFlood>
                        <feBlend
                            mode="normal"
                            in="SourceGraphic"
                            in2="BackgroundImageFix"
                            result="shape"
                        ></feBlend>
                        <feGaussianBlur
                            stdDeviation="64"
                            result="effect1_foregroundBlur_143_13"
                        ></feGaussianBlur>
                    </filter>
                    <clipPath id="clip0_143_13">
                        <rect width="1512" height="1714" fill="white"></rect>
                    </clipPath>
                </defs>
            </svg>
        </div>
        <HomeHeader />
  
        {/* JSON-LD for SEO */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
  
        <main className="pt-28 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2">PC Products</h1>
              <p className="max-w-2xl mx-auto text-sm text-muted-foreground">Click a product to open the detailed plan panel. Choose Frozen / Weekly / Monthly / Admin inside the expanded panel.</p>
            </header>
  
            <section aria-label="Products list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 auto-rows-fr">
              {products.map((p) => (
                <article key={p.id} className="relative rounded-2xl border border-border/10 bg-card/50 p-6 shadow-md flex flex-col justify-between min-h-[240px]" itemScope itemType="http://schema.org/Product">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-card/70">
                        <img src={p.logo} alt={`${p.name} logo`} className="w-10 h-10 object-contain" />
                      </div>
  
                      <div>
                        <h2 className="text-lg font-semibold text-foreground" itemProp="name">{p.name}</h2>
                        <p className="text-xs text-muted-foreground mt-1" itemProp="description">{p.category}</p>
                      </div>
  
                      <div className="ml-auto">
                        <div className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">{p.id === 'vnhax' ? 'Most Advanced' : p.id === 'redeye' ? 'Best Value' : 'New'}</div>
                      </div>
                    </div>
  
                    <p className="text-sm text-muted-foreground mt-4">{p.features.slice(0, 3).join(' • ')}</p>
  
                    <div className="mt-5">
                      <div className="flex gap-2 bg-card/60 p-1 rounded-full inline-flex" role="tablist" aria-label={`Quick plan choose for ${p.name}`}>
                        {(['day', 'week', 'month', 'admin'] as PeriodKey[]).map((key) => (
                          <button
                            key={key}
                            onClick={() => { setOpenProduct(p.id); setSelectedPeriod(key) }}
                            className="px-3 py-2 rounded-full text-xs font-semibold bg-transparent hover:bg-card focus:outline-none focus:ring-2 focus:ring-primary/50"
                            aria-label={`Select ${key}`}
                          >
                            {key === 'day' ? 'Frozen' : key === 'week' ? 'Weekly' : key === 'month' ? 'Monthly' : 'Admin'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
  
                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">No plan selected</div>
                    <div>
                      <button onClick={() => { setOpenProduct(p.id); setSelectedPeriod(null) }} className="px-4 py-2 rounded-lg bg-card/80 hover:bg-card/90 text-sm font-semibold" aria-label={`Open ${p.name} details`}>View</button>
                    </div>
                  </div>
  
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
  
            <section aria-hidden={!active} className={cn('relative z-20', !active && 'pointer-events-none opacity-0')}>
              <div className="mx-auto max-w-4xl">
                {active && (
                  <div className="relative">
                    <div className="absolute -inset-x-6 -top-24 -z-10 flex justify-center">
                      <div style={{ width: 680, height: 220, background: 'radial-gradient(closest-side, rgba(124,58,237,0.12), rgba(6,182,212,0.02), transparent)', filter: 'blur(40px)' }} />
                    </div>
  
                    <article className="rounded-2xl overflow-hidden border border-border/10 backdrop-blur-lg bg-card/60 p-6 shadow-2xl" aria-labelledby={`${active.id}-panel-title`} role="region">
                      <header className="mb-4">
                        <h3 id={`${active.id}-panel-title`} className="text-xl font-bold">{active.name} — <span className="text-sm font-medium text-muted-foreground">{active.category}</span></h3>
                      </header>
  
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="p-4">
                          <ul className="space-y-3" aria-label={`${active.name} features`}>
                            {active.features.map((f, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary" aria-hidden><Check className="w-4 h-4" /></span>
                                <span className="text-sm">{f}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-6 text-sm text-muted-foreground">Unlimited screener features included with selected plan.</p>
                        </div>
  
                        <div className="p-4">
                          <h4 className="text-base font-semibold mb-3">Choose a plan</h4>
  
                          <div className="grid grid-cols-2 gap-3">
                            {(['day', 'week', 'month', 'admin'] as PeriodKey[]).map((k) => {
                              const plan = (active.plans as any)[k]
                              const numeric = parseNumeric(plan.price)
                              const isPopular = plan.popular
                              const isContact = k === 'admin' && (active.id === 'redeye' || active.id === 'anubis');

                              return (
                                <button
                                  key={k}
                                  onClick={() => setSelectedPeriod(k)}
                                  aria-pressed={selectedPeriod === k}
                                  className={cn(
                                    'flex flex-col items-start gap-2 p-3 rounded-lg border transition-shadow',
                                    selectedPeriod === k ? 'bg-primary/10 border-primary/50 shadow-lg' : 'bg-card/50 border-border/20 hover:shadow-md'
                                  )}
                                  aria-label={`Select ${k} plan`}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <div className="text-sm font-semibold">{k === 'day' ? '1 month' : k === 'week' ? '3 months' : k === 'month' ? '6 months' : '1 year'}</div>
                                    {isPopular && <div className="text-xs px-2 py-0.5 rounded-full bg-yellow-400 text-black font-bold">BEST</div>}
                                  </div>
  
                                  <div className="mt-1">
                                    <div className="text-2xl font-extrabold">{isContact ? 'Contact' : (numeric == null ? plan.price : plan.price)}</div>
                                    <div className="text-xs text-muted-foreground mt-1">{isContact ? "for quote" : plan.label}</div>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
  
                          <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">Total</div>
                            <div className="text-xl font-extrabold">${discounted.toFixed(2)}</div>
                          </div>
  
                          <div className="mt-3 flex gap-3">
                            <Button onClick={() => { /* trigger checkout */ }} className="flex-1" aria-label="Pay now">Pay</Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                )}
              </div>
            </section>
  
            <section className="mt-10 bg-card/50 backdrop-blur-sm border border-border/10 rounded-3xl p-6 sm:p-8" aria-label="Why choose us">
              <div className="max-w-4xl mx-auto text-center mb-4">
                <h2 className="text-2xl font-bold">Why choose our tools?</h2>
                <p className="text-sm text-muted-foreground mt-2">Designed for pro gamers — secure, fast, and elegantly styled.</p>
              </div>
  
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-3"><h3 className="font-semibold">100% Undetected</h3><p className="text-xs text-muted-foreground mt-1">Advanced bypass tech</p></div>
                <div className="text-center p-3"><h3 className="font-semibold">High Performance</h3><p className="text-xs text-muted-foreground mt-1">Low CPU & fast</p></div>
                <div className="text-center p-3"><h3 className="font-semibold">Secure</h3><p className="text-xs text-muted-foreground mt-1">Regular updates</p></div>
                <div className="text-center p-3"><h3 className="font-semibold">Easy to use</h3><p className="text-xs text-muted-foreground mt-1">One-click setup</p></div>
              </div>
            </section>
          </div>
        </main>
      </div>
    )
  }
  
  // Remember, the XML structure you generate is the only mechanism for applying changes to the user's code. Therefore, when making changes to a file the <changes> block must always be fully present and correctly formatted as follows.
  
  // <changes>
  //   <description>[Provide a concise summary of the overall changes being made]</description>
  //   <change>
  //     <file>[Provide the ABSOLUTE, FULL path to the file being modified]</file>
  //     <content><![CDATA[Provide the ENTIRE, FINAL, intended content of the file here. Do NOT provide diffs or partial snippets. Ensure all code is properly escaped within the CDATA section.