'use client'
import React, { useState, useMemo } from 'react';
import { Check, X } from 'lucide-react';
import HomeHeader from '@/app/header';

// Utility function (Mocked for single file context)
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');

// Dummy Plan Data (Based on the 2x3 grid in the image)
const plansData = [
  { period: '1 month', price: '$18', discounted: '$16.2', discount: '10%', duration: '1 m' },
  { period: '3 months', price: '$18', discounted: '$16.2', discount: '10%', duration: '3 m' },
  { period: '6 months', price: '$15.3', discounted: '$14.4', discount: '20%', duration: '6 m' },
  { period: '1 year', price: '$15.3', discounted: '$14.4', discount: '20%', duration: '1 y' },
];

// Features List (Based on the image content)
const features = [
  'Access to screener',
  'Favorite coins',
  'Price alerts',
  'Coin data',
  'Full coin history',
  'Access to "Coin" section',
  'Advanced alerts',
  'Psychology section',
];

// Helper component for the individual plan tile
const PlanTile = ({ plan, isSelected, onClick }: { plan: any, isSelected: boolean, onClick: () => void }) => {
  const isDiscounted = plan.price !== plan.discounted;
  
  // Custom logic to handle the specific layout from the image
  let topDiscountLabel = null;
  let bottomDiscountLabel = null;

  if (plan.period === '1 month' || plan.period === '3 months') {
    topDiscountLabel = '10%';
  } else if (plan.period === '6 months') {
    bottomDiscountLabel = '20%';
  } else if (plan.period === '1 year') {
    bottomDiscountLabel = '20%';
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        'relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg transition-all duration-200 text-left w-full h-full text-center',
        isSelected 
          ? 'bg-primary/20 border border-primary' 
          : 'bg-muted/50 hover:bg-muted/80 border border-transparent hover:border-primary/50'
      )}
    >
      {/* Discount Tag on Top Right */}
      {topDiscountLabel && (
        <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
          -{topDiscountLabel}
        </div>
      )}

      {/* Period/Duration */}
      <div className="text-sm font-semibold tracking-wider text-foreground/90">
        {plan.period}
      </div>

      {/* Discounted Price (Big) */}
      <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-foreground">
        {plan.discounted}
      </div>

      {/* Original Price (Strikethrough) */}
      {isDiscounted && (
        <div className="text-xs line-through text-muted-foreground -mt-1">
          {plan.price}
        </div>
      )}

      {/* Discount Tag on Bottom Left */}
      {bottomDiscountLabel && (
        <div className="absolute bottom-0 left-0 transform -translate-x-1/3 translate-y-1/3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
          -{bottomDiscountLabel}
        </div>
      )}
    </button>
  );
};

// Custom Button Component to fix ReferenceError
const Button = ({ children, onClick, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    onClick={onClick}
    className={cn('px-4 py-2 rounded-lg font-semibold transition-colors', className)}
    {...props}
  >
    {children}
  </button>
);

// Main Pricing Card Component
const PricingCard = () => {
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0); // Default to '1 month'
  
  const activePlan = plansData[selectedPlanIndex];

  // Logic to parse price (assuming it's always in '$X.X' format and only the number is needed)
  const parseNumeric = (price: string) => {
    const n = Number(price.replace(/[^0-9.]+/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  
  const numericDiscountedPrice = parseNumeric(activePlan.discounted);
  const total = numericDiscountedPrice; 

  const displayTotal = total;
  
  // Custom implementation of the image layout in a single card
  return (
    <div className="bg-card p-4 sm:p-6 rounded-2xl border border-border shadow-lg w-full max-w-sm mx-auto flex flex-col h-full">
      
      {/* Header: Premium */}
      <div className="text-center mb-5">
        <h2 className="text-2xl font-extrabold text-foreground">Premium</h2>
        <p className="text-sm text-muted-foreground">All screener features — one price!</p>
      </div>

      {/* Features List */}
      <ul className="space-y-2 mb-6">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500 shrink-0"/>
            <span className="text-sm text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {plansData.map((plan, index) => (
          <PlanTile
            key={index}
            plan={plan}
            isSelected={selectedPlanIndex === index}
            onClick={() => setSelectedPlanIndex(index)}
          />
        ))}
      </div>
      
      {/* Total and Checkout Buttons */}
      <div className="flex justify-between items-center mb-4 pt-3 border-t border-border">
        <span className="text-base text-muted-foreground">Total</span>
        <span className="text-xl font-extrabold text-foreground">${displayTotal.toFixed(2)}</span> 
      </div>
      
      <div className="flex gap-3 mt-auto">
        <Button 
          onClick={() => { /* Placeholder for payment logic */ console.log('Initiating Payment...'); }}
          className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg hover:bg-primary/90"
        >
          Pay
        </Button>
        <Button 
          onClick={() => { /* Placeholder for closing/returning */ }} 
          className="py-3 px-6 rounded-xl bg-muted hover:bg-muted/80 text-foreground"
        >
          Close
        </Button>
      </div>
    </div>
  );
};


// Main Wrapper component to display three cards as per the image
export default function PCProductsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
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
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pt-24">
        <PricingCard />
        <PricingCard />
        <PricingCard />
      </div>
    </div>
  );
}
