'use client'
import React, { useState, useMemo } from 'react';
import { Check, X } from 'lucide-react'; 

// Utility function (Mocked for single file context)
const cn = (...classes) => classes.filter(Boolean).join(' ');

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
const PlanTile = ({ plan, isSelected, onClick }) => {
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
          ? 'bg-purple-600/50 border border-purple-500 shadow-lg shadow-purple-500/20' 
          : 'bg-[#151515] hover:bg-white/10 border border-[#151515] hover:border-purple-500/50'
      )}
    >
      {/* Discount Tag on Top Right */}
      {topDiscountLabel && (
        <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-700 text-white/90">
          -{topDiscountLabel}
        </div>
      )}

      {/* Period/Duration */}
      <div className="text-sm font-semibold tracking-wider text-white/90">
        {plan.period}
      </div>

      {/* Discounted Price (Big) */}
      <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
        {plan.discounted}
      </div>

      {/* Original Price (Strikethrough) */}
      {isDiscounted && (
        <div className="text-xs line-through text-white/50 -mt-1">
          {plan.price}
        </div>
      )}

      {/* Discount Tag on Bottom Left */}
      {bottomDiscountLabel && (
        <div className="absolute bottom-0 left-0 transform -translate-x-1/3 translate-y-1/3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-700 text-white/90">
          -{bottomDiscountLabel}
        </div>
      )}
    </button>
  );
};

// Custom Button Component to fix ReferenceError
const Button = ({ children, onClick, className, ...props }) => (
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
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState<{ code: string; discountPercent: number } | null>(null);

  const activePlan = plansData[selectedPlanIndex];

  // Logic to parse price (assuming it's always in '$X.X' format and only the number is needed)
  const parseNumeric = (price: string) => {
    const n = Number(price.replace(/[^0-9.]+/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  
  const numericDiscountedPrice = parseNumeric(activePlan.discounted);
  const total = numericDiscountedPrice; 
  
  // Promocode logic (Placeholder)
  const applyPromo = () => {
    const code = promo.trim().toLowerCase();
    if (code === 'save40') {
      setPromoApplied({ code: 'SAVE40', discountPercent: 40 });
    } else {
      setPromoApplied(null);
    }
  };

  // Calculate final discounted price if promo is applied
  const finalTotal = useMemo(() => {
    if (promoApplied) {
      // Apply promo discount to the already discounted price (total)
      const discounted = total * (1 - promoApplied.discountPercent / 100);
      return +discounted.toFixed(2);
    }
    return +total.toFixed(2);
  }, [total, promoApplied]);

  // Price for display in total (adjusted if promo is applied)
  const displayTotal = promoApplied ? finalTotal : total;
  
  // Custom implementation of the image layout in a single card
  return (
    <div className="bg-[#0f0f0f] p-4 sm:p-6 rounded-2xl border border-white/10 shadow-2xl w-full max-w-sm mx-auto flex flex-col font-['Inter'] h-full">
      
      {/* Header: Premium */}
      <div className="text-center mb-5">
        <h2 className="text-2xl font-extrabold text-white">Premium</h2>
        <p className="text-sm text-white/60">All screener features — one price!</p>
      </div>

      {/* Features List */}
      <ul className="space-y-2 mb-6">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-500 shrink-0"/>
            <span className="text-sm text-white/80">{f}</span>
          </li>
        ))}
      </ul>
      
      {/* Pricing Grid (2x2 visually, but using 4 tiles) */}
      {/* NOTE: The image shows 4 tiles but arranged to look like a 2x3 grid with extra spacing, 
          I will make it a 2x2 grid that is perfectly spaced for cleanliness and responsiveness. */}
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

      {/* Loyal User Special Discount Banner */}
      <div className="bg-[#151515] p-4 rounded-xl mb-6 flex flex-col items-center border border-purple-500/20">
        <div className="text-xl font-extrabold text-purple-400 mb-2">-40%</div>
        <div className="text-sm text-white/70 text-center">Loyal user special discount — limited!</div>
        
        {/* Countdown / Special Number Display (Static recreation of 2 4 0 0) */}
        <div className="mt-3 flex gap-2 justify-center">
            {['2', '4', '0', '0'].map((digit, i) => (
                <div key={i} className="bg-black text-white text-lg font-bold w-8 h-10 flex items-center justify-center rounded-md border border-white/10 shadow-inner">
                    {digit}
                </div>
            ))}
        </div>
      </div>

      {/* Promocode Input and Apply Button */}
      <div className="flex gap-3 items-center mb-4">
        <input 
          className="flex-1 px-3 py-2 rounded-lg bg-[#151515] border border-white/10 text-sm placeholder-white/50 focus:border-purple-500 focus:bg-black/20 transition-colors" 
          placeholder="Promocode" 
          value={promo} 
          onChange={(e) => setPromo(e.target.value)} 
        />
        <Button 
          onClick={applyPromo} 
          className="bg-purple-700 hover:bg-purple-600 text-white"
        >
          Apply
        </Button>
      </div>
      
      {/* Total and Checkout Buttons */}
      <div className="flex justify-between items-center mb-4 pt-3 border-t border-white/10">
        <span className="text-base text-white/70">Total</span>
        {/* Price Placement Fixed: Now perfectly inside the card */}
        <span className="text-xl font-extrabold text-white">${displayTotal.toFixed(2)}</span> 
      </div>
      
      <div className="flex gap-3">
        <Button 
          onClick={() => { /* Placeholder for payment logic */ console.log('Initiating Payment...'); }} // alert() replaced with console.log
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 font-bold text-black text-lg shadow-lg shadow-purple-500/30 hover:opacity-90 transition-opacity"
        >
          Pay
        </Button>
        <Button 
          onClick={() => { /* Placeholder for closing/returning */ }} 
          className="py-3 px-6 rounded-xl bg-white/10 hover:bg-white/20 text-white"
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
    // Main container with dark background, only including the essential styles
    <div className="min-h-screen bg-gradient-to-b from-black via-[#07121a] to-black text-white py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      
      {/* Render three Pricing Cards side-by-side (responsive) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <PricingCard />
        <PricingCard />
        <PricingCard />
      </div>
    </div>
  );
}
