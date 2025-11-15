
'use client'
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import HomeHeader from '../../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';

// --- Utility Functions & Components ---

// Custom cn utility function to replace external import
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

// --- Data for Android Products ---
const nonRootFeatures1 = [
  'Full Android Compatibility (Non-Root)',
  'Advanced ESP & Aimbot',
  'Built-in Safety for Main IDs',
  'One-Click Secure Installation',
  'Regular Updates & Patches',
  'Dedicated Android Support',
  'Optimized for Low-End Devices',
  'Intuitive Mobile Interface',
];

const nonRootFeatures2 = [
  'Player & Item ESP',
  'Guaranteed Non-Root Support',
  'Aimbot & Recoil Control',
  'Radar & Vehicle Visuals',
  '24/7 Priority Support',
  'User-Friendly Touch Controls',
  'Auto-Configuration for Android',
  'Instant OTA Updates',
];

const nonRootFeatures3 = [
  'Stealthy Silent Aimbot',
  'Adjustable Aimbot FOV',
  'Draw FOV Circle on Screen',
  'Ignore Knocked Players',
  'Visualize Current Aim Target',
  'Draw Line to Enemy',
  'Optimized for Battery Life',
  'Custom Aim Acceleration',
];

const rootFeatures1 = [
    'Full Root-Level Access & Control',
    'Kernel-Level ESP & Aimbot',
    'Maximum Performance on Rooted Devices',
    'Advanced System Tweaks',
    'Regular Updates for Rooted Kernels',
    'Priority Support for Root Users',
    'Deep System Integration',
    'Highly Customizable Interface',
];

const rootFeatures2 = [
    'Advanced Player & Item ESP with Root',
    'Kernel-Level Anti-Cheat Bypass',
    'Precision Aimbot & Zero Recoil',
    'Advanced Radar & Vehicle Integration',
    'Expert 24/7 Root Support',
    'Pro-Gamer Touch Controls',
    'Custom ROM & Kernel Support',
    'Instant OTA Updates for Rooted Builds',
];


// Plans data
const zoloPlansData = [
  { period: '1 Day', type: 'price', price: '$5', discounted: '$5', discount: '' },
  { period: '7 Days', type: 'price', price: '$15', discounted: '$15', discount: '' },
  { period: '30 Days', type: 'price', price: '$30', discounted: '$30', discount: '' },
  { period: 'Lifetime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];

const shieldPlansData = [
  { period: '1 Day', type: 'price', price: '$5', discounted: '$5', discount: '' },
  { period: '7 Days', type: 'price', price: '$15', discounted: '$15', discount: '' },
  { period: '30 Days', type: 'price', price: '$30', discounted: '$30', discount: '' },
  { period: 'Lifetime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];

const kingMoodPlansData = [
  { period: '1 Day', type: 'price', price: '$5', discounted: '$5', discount: '' },
  { period: '7 Days', type: 'price', price: '$15', discounted: '$15', discount: '' },
  { period: '30 Days', type: 'price', price: '$30', discounted: '$30', discount: '' },
  { period: 'Lifetime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];

const kernalNinjaPlansData = [
  { period: '1 Day', type: 'price', price: '$6', discounted: '$6', discount: '' },
  { period: '7 Days', type: 'price', price: '$20', discounted: '$20', discount: '' },
  { period: '30 Days', type: 'price', price: '$40', discounted: '$40', discount: '' },
  { period: 'Lifetime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];

const sharpshooterPlansData = [
  { period: '1 Day', type: 'price', price: '$6', discounted: '$6', discount: '' },
  { period: '7 Days', type: 'price', price: '$20', discounted: '$20', discount: '' },
  { period: '30 Days', type: 'price', price: '$40', discounted: '$40', discount: '' },
  { period: 'Lifetime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];


// --- Components ---

const PlanTile = ({ plan, isSelected, onClick }: { plan: any, isSelected: boolean, onClick: () => void }) => {
  const isDiscounted = plan.price !== plan.discounted;
  const isContactTile = plan.type === 'contact';
  const isComingSoon = plan.type === 'coming_soon';
  const isPricePlan = plan.type === 'price' || (!isContactTile && !isComingSoon);
  
  const discountValue = plan.discount ? plan.discount.replace('%', '') : '0';
  const is10Percent = parseInt(discountValue) < 15;

  const handleClick = () => {
    if (isContactTile && plan.link) {
      window.open(plan.link, '_blank');
    }
    if (!isComingSoon) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isComingSoon}
      className={cn(
        'relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg transition-all duration-200 text-left w-full h-full text-center',
        isComingSoon
          ? 'bg-muted/50 border border-border/50 cursor-not-allowed'
          : isSelected
          ? 'ring-2 ring-primary border-primary bg-muted'
          : 'bg-muted/50 hover:bg-muted border border-border hover:border-border/50'
      )}
    >
      {plan.discount && isPricePlan && (
         <div 
           className={cn(
             "absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4 text-[10px] font-bold px-2 py-0.5 rounded-full text-white",
             is10Percent ? 'bg-blue-600' : 'bg-purple-600'
           )}
         >
          -{plan.discount}
        </div>
      )}

      {isContactTile ? (
        <>
          <div className="text-xl font-bold uppercase tracking-wider text-primary font-space-grotesk">{plan.period}</div>
          <div className="text-xs text-muted-foreground mt-1">Custom/Lifetime Key</div>
        </>
      ) : isComingSoon ? (
        <>
          <div className="text-sm font-semibold text-muted-foreground mb-1">
            {plan.period}
          </div>
          <div className="text-xl font-extrabold text-muted-foreground/50 -mt-0.5 font-space-grotesk">
            N/A
          </div>
        </>
      ) : (
        <>
          <div className="text-sm font-semibold text-muted-foreground mb-1">
            {plan.period}
          </div>
          {isDiscounted && (
            <div className="text-xs line-through text-muted-foreground/80 font-space-grotesk">
              {plan.price}
            </div>
          )}
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground -mt-0.5 font-space-grotesk">
            {plan.discounted}
          </div>
        </>
      )}
    </button>
  );
};

const PricingCard = ({ title, features, plans, isPopular = false }: { title: string; features: string[]; plans: any[]; isPopular?: boolean; }) => {
  const defaultIndex = plans.findIndex(plan => plan.type === 'price');
  const initialIndex = defaultIndex !== -1 ? defaultIndex : 0;
  
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(initialIndex);
  
  const activePlan = plans[selectedPlanIndex];

  const parseNumeric = (price: string) => {
    const n = Number(price.replace(/[^0-9.]+/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  
  const discountedTotal = parseNumeric(activePlan.discounted);
  const originalTotal = parseNumeric(activePlan.price);

  const showOriginalPriceInTotal = originalTotal !== discountedTotal;
  const isContactPlan = activePlan.type === 'contact';
  const isComingSoonPlan = activePlan.type === 'coming_soon';

  return (
    <div className="relative w-full mx-auto flex flex-col h-full">
      {isPopular && (
        <div 
          className="absolute top-0 right-5 transform -translate-y-1/2 
                     bg-primary text-primary-foreground border border-primary/50
                     text-xs font-bold uppercase tracking-wider px-4 py-1.5 
                     rounded-full z-10" 
        >
          Popular
        </div>
      )}

      <div className="bg-card text-card-foreground p-4 sm:p-5 rounded-xl border border-border shadow-lg w-full flex flex-col h-full">
        
        <div className="text-left mb-5">
          <h2 className="text-xl font-bold text-foreground mb-1 font-space-grotesk">{title}</h2>
          <p className="text-xs text-muted-foreground">All screener features — one price!</p>
        </div>

        <ul className="space-y-1.5 mb-6 flex-grow">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5"/> 
              <span className="text-sm text-muted-foreground font-space-grotesk">{f}</span>
            </li>
          ))}
        </ul>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {plans.map((plan, index) => (
            <PlanTile
              key={index}
              plan={plan}
              isSelected={selectedPlanIndex === index}
              onClick={() => setSelectedPlanIndex(index)}
            />
          ))}
        </div>
        
        <div className="flex justify-between items-center py-3 border-t border-border">
          <span className="text-sm font-semibold text-muted-foreground">Total</span>
          
          <div className="flex items-baseline space-x-2"> 
            {isComingSoonPlan ? (
              <span className="text-xl font-bold text-muted-foreground/50 font-space-grotesk">N/A</span>
            ) : isContactPlan ? (
              <span className="text-xl font-bold text-foreground font-space-grotesk">Custom Quote</span>
            ) : (
              <>
                {showOriginalPriceInTotal && (
                  <span className="text-sm line-through text-red-500 font-space-grotesk">
                    ${originalTotal.toFixed(2)}
                  </span>
                )}
                <span className="text-xl font-bold text-foreground font-space-grotesk">${discountedTotal.toFixed(2)}</span> 
              </>
            )}
          </div>
        </div>
        
        <div className="mt-4">
          <button
            onClick={() => { console.log('Initiating Payment...'); }}
            className={cn(
              "w-full py-3 rounded-lg text-base font-bold transition-colors shadow-lg font-space-grotesk hover-shimmer-button", 
              isComingSoonPlan
                ? "bg-muted cursor-not-allowed shadow-none text-muted-foreground" 
                : isContactPlan
                ? "bg-purple-600 text-white hover:bg-purple-700 shadow-purple-600/30" 
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/30"
            )}
            disabled={isComingSoonPlan}
          >
            {isComingSoonPlan ? 'Unavailable' : isContactPlan ? 'Contact Now' : 'Pay'}
          </button>
        </div>
      </div>
    </div>
  );
};


export default function AndroidProductsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-['Inter'] overflow-hidden">
        <div className="absolute inset-0 -z-0 h-full w-full bg-background dark:bg-black bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b from-background via-transparent to-transparent"></div>
        <div className="pointer-events-none absolute inset-0 -z-10 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)] dark:[mask-image:radial-gradient(transparent_5%,black)]">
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
                            className="text-primary/5 dark:text-primary/10"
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
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap');
          .font-space-grotesk {
            font-family: 'Space Grotesk', sans-serif;
          }
        `}
      </style>
      
      <HomeHeader /> 
      
      <main className="relative z-10 pt-28 sm:pt-32 lg:pt-48 pb-16 px-4"> 
        <div className="max-w-7xl mx-auto"> 
          
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-3 font-space-grotesk tracking-tight">
                Android Gaming Products
            </h1>
            <p className="text-sm md:text-lg text-muted-foreground max-w-xl mx-auto font-light px-4 sm:px-0">
                Explore our premium tools for Android, supporting both Root and Non-Root devices for a superior gaming experience.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8 font-space-grotesk tracking-tight text-foreground">Non-Rooted Devices</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch"> 
              <PricingCard title="Zolo Non-Root" features={nonRootFeatures1} plans={zoloPlansData} isPopular={true} />
              <PricingCard title="Shield Non-Root" features={nonRootFeatures2} plans={shieldPlansData} />
              <PricingCard title="King Mood Android" features={nonRootFeatures3} plans={kingMoodPlansData} />
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-center mb-8 font-space-grotesk tracking-tight text-foreground">Rooted Devices</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start justify-center lg:max-w-4xl mx-auto"> 
              <PricingCard title="Kernal Ninja" features={rootFeatures1} plans={kernalNinjaPlansData} />
              <PricingCard title="Sharpshooter" features={rootFeatures2} plans={sharpshooterPlansData} />
            </div>
          </div>

        </div>
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}

