
'use client'
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import HomeHeader from '../../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';

// --- Utility Functions & Components ---

// Custom cn utility function to replace external import
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

// --- Data for iOS Products ---
const vniOSFeatures = [
  'Full iOS Compatibility',
  'ESP & Aimbot Features',
  'Jailbreak & Non-Jailbreak Support',
  'One-Click Secure Installation',
  'Regular Updates & Patches',
  'Dedicated iOS Support',
  'Low Power Consumption',
  'Intuitive Mobile Interface',
];

const tornadoiOSFeatures = [
  'Advanced Player & Item ESP',
  'Built-in Anti-Cheat Bypass',
  'Smooth Aimbot & Recoil Control',
  'Radar & Vehicle Visuals',
  '24/7 Priority Support',
  'User-Friendly Touch Controls',
  'Auto-Configuration for iOS Devices',
  'Instant OTA Updates',
];

const zohoiOSFeatures = [
  'Stealthy Silent Aimbot',
  'Adjustable Aimbot FOV',
  'Draw FOV Circle on Screen',
  'Ignore Knocked Players',
  'Visualize Current Aim Target',
  'Draw Line to Enemy',
  'Optimized for Battery Life',
  'Customizable Aim Acceleration',
];

// Plans data for Vn iOS
const vniOSPlansData = [
  { period: 'Frozen', duration: '1 Day', type: 'price', price: '$6', discounted: '$6', discount: '' },
  { period: 'Week', duration: '7 Days', type: 'price', price: '$18', discounted: '$16', discount: '11%' },
  { period: 'Month', duration: '30 Days', type: 'price', price: '$35', discounted: '$30', discount: '14%' },
  { period: 'Admin', duration: 'LifeTime', type: 'price', price: '$200', discounted: '$160', discount: '20%' },
];

// Plans data for Tornado iOS
const tornadoiOSPlansData = [
  { period: 'Frozen', duration: '1 Day', type: 'price', price: '$7', discounted: '$7', discount: '' },
  { period: 'Week', duration: '7-Days', type: 'price', price: '$20', discounted: '$20', discount: '' },
  { period: 'Month', duration: '30-Days', type: 'price', price: '$40', discounted: '$40', discount: '' },
  { period: 'Contact', duration: 'LifeTime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];

// Plans data for Zoho iOS
const zohoiOSPlansData = [
  { period: 'Frozen', duration: '1 Day', type: 'coming_soon', price: '', discounted: '', discount: '' },
  { period: 'Week', duration: '7 Days', type: 'price', price: '$25', discounted: '$25', discount: '' },
  { period: 'Month', duration: '30 Days', type: 'price', price: '$50', discounted: '$50', discount: '' },
  { period: 'Contact', duration: 'LifeTime', type: 'contact', link: 'https://vnhax.site/contact-us/', price: '', discounted: '', discount: '' },
];


// --- Components ---

const PlanTile = ({ plan, isSelected, onClick }: { plan: any, isSelected: boolean, onClick: () => void }) => {
  const isDiscounted = plan.price !== plan.discounted;
  const isContactTile = plan.type === 'contact'; // Check for contact type
  const isComingSoon = plan.type === 'coming_soon'; // Check for coming soon type
  const isPricePlan = plan.type === 'price' || (!isContactTile && !isComingSoon); // Default to price if type is missing/generic
  
  // Custom logic to determine discount tag color based on the user's image (10% blue, 20% purple/primary)
  const discountValue = plan.discount.replace('%', '');
  const is10Percent = parseInt(discountValue) < 15;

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

// Added `isPopular` prop to PricingCard
const PricingCard = ({ title, features, plans, isPopular = false }: { title: string; features: string[]; plans: any[]; isPopular?: boolean; }) => {
  // Find the first plan that is a 'price' type to set as default.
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
  const isContactPlan = activePlan.type === 'contact'; // Check for contact plan
  const isComingSoonPlan = activePlan.type === 'coming_soon'; // Check for coming soon plan

  return (
    <div className="relative w-full mx-auto flex flex-col h-full">
      {isPopular && (
        <div 
          className="absolute top-0 right-5 transform -translate-y-1/2 
                     bg-blue-600 text-white border border-blue-500
                     text-xs font-bold uppercase tracking-wider px-4 py-1.5 
                     rounded-full z-10" 
        >
          Popular
        </div>
      )}

      <div className="bg-[#121212] p-4 sm:p-5 rounded-xl border border-[#2b2b2b] shadow-xl w-full flex flex-col h-full text-white">
        
        <div className="text-left mb-5">
          <h2 className="text-xl font-bold text-white mb-1 font-space-grotesk">{title}</h2>
          <p className="text-xs text-white/60">All screener features — one price!</p>
        </div>

        <ul className="space-y-1.5 mb-6 flex-grow">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5"/> 
              <span className="text-sm text-white/80 font-space-grotesk">{f}</span>
            </li>
          ))}
        </ul>
        
        <div className="grid grid-cols-2 gap-3 mb-6">
          {plans.map((plan, index) => (
            <PlanTile
              key={index}
              plan={plan}
              isSelected={selectedPlanIndex === index}
              onClick={() => setSelectedPlanIndex(index)}
            />
          ))}
        </div>
        
        <div className="flex justify-between items-center py-3 border-t border-[#2b2b2b]">
          <span className="text-sm font-semibold text-white/80">Total</span>
          
          <div className="flex items-baseline space-x-2"> 
            {isComingSoonPlan ? (
              <span className="text-xl font-bold text-white/40 font-space-grotesk">N/A</span>
            ) : isContactPlan ? (
              <span className="text-xl font-bold text-white font-space-grotesk">Custom Quote</span>
            ) : (
              <>
                {showOriginalPriceInTotal && (
                  <span className="text-sm line-through text-red-500 font-space-grotesk">
                    ${originalTotal.toFixed(2)}
                  </span>
                )}
                <span className="text-xl font-bold text-white font-space-grotesk">${discountedTotal.toFixed(2)}</span> 
              </>
            )}
          </div>
        </div>
        
        <div className="mt-4">
          <button
            onClick={() => { console.log('Initiating Payment...'); }}
            className={cn(
              "w-full py-3 rounded-lg text-white text-base font-bold transition-colors shadow-lg font-space-grotesk", 
              isComingSoonPlan
                ? "bg-gray-700/50 cursor-not-allowed shadow-none" 
                : isContactPlan
                ? "bg-purple-600 hover:bg-purple-700 shadow-purple-600/30" 
                : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/30"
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


export default function IOSProductsPage() {
  return (
    <div className="relative min-h-screen bg-black text-white font-['Inter'] overflow-x-hidden">
        <div className="absolute inset-0 -z-0 h-full w-full bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b from-[#050505] via-transparent to-transparent"></div>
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
                            fill="white"
                            fillOpacity="0.15"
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
      
      <main className="relative z-10 pt-28 sm:pt-32 pb-16 px-4"> 
        <div className="max-w-7xl mx-auto"> 
          
          <div className="text-center mb-12 lg:mb-16 pt-8 sm:pt-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 font-space-grotesk tracking-tight">
                iOS Gaming Products
            </h1>
            <p className="text-sm md:text-base text-white/70 max-w-xl mx-auto font-light px-4 sm:px-0">
                Discover our range of premium tools for iOS. Enhance your gaming on iPhone and iPad with our optimized solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch"> 
            <PricingCard title="Vn iOS" features={vniOSFeatures} plans={vniOSPlansData} isPopular={true} />
            <PricingCard title="Tornado iOS" features={tornadoiOSFeatures} plans={tornadoiOSPlansData} />
            <PricingCard title="Zoho iOS" features={zohoiOSFeatures} plans={zohoiOSPlansData} />
          </div>
        </div>
      </main>
      <NewsletterSection />
      <Footer />
    </div>
  );
}

    