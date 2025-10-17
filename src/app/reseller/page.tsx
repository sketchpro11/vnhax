
'use client'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Head from 'next/head'
import HomeHeader from '../header'
import dynamic from 'next/dynamic'
import { ContactCard } from '@/components/ui/contact-card'
import { Phone, Mail, ArrowRight, Search } from 'lucide-react'
import AnimatedBeamInput from '@/components/ui/animated-beam-input'
import ShimmerButton from '@/components/ui/shimmer-button'
import { Textarea } from '@/components/ui/textarea'

const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });

// Country data with timezones
const countriesWithTimezones = [
  { name: 'United States', timezone: 'EST' },
  { name: 'United Kingdom', timezone: 'GMT' },
  { name: 'Canada', timezone: 'EST' },
  { name: 'Australia', timezone: 'AEST' },
  { name: 'Germany', timezone: 'CET' },
  { name: 'France', timezone: 'CET' },
  { name: 'Japan', timezone: 'JST' },
  { name: 'Singapore', timezone: 'SGT' },
  { name: 'UAE', timezone: 'GST' },
  { name: 'Pakistan', timezone: 'PKT' },
  { name: 'India', timezone: 'IST' },
  { name: 'Brazil', timezone: 'BRT' },
  { name: 'China', timezone: 'CST' },
  { name: 'South Africa', timezone: 'SAST' },
  { name: 'Mexico', timezone: 'CST' },
  { name: 'Russia', timezone: 'MSK' },
  { name: 'South Korea', timezone: 'KST' },
  { name: 'Turkey', timezone: 'TRT' },
  { name: 'Italy', timezone: 'CET' },
  { name: 'Spain', timezone: 'CET' },
  { name: 'Netherlands', timezone: 'CET' },
  { name: 'Sweden', timezone: 'CET' },
  { name: 'Norway', timezone: 'CET' },
  { name: 'Denmark', timezone: 'CET' },
  { name: 'Finland', timezone: 'EET' },
  { name: 'Poland', timezone: 'CET' },
  { name: 'Austria', timezone: 'CET' },
  { name: 'Switzerland', timezone: 'CET' },
  { name: 'Belgium', timezone: 'CET' },
  { name: 'Portugal', timezone: 'WET' },
  { name: 'Ireland', timezone: 'GMT' },
  { name: 'New Zealand', timezone: 'NZST' },
  { name: 'Argentina', timezone: 'ART' },
  { name: 'Chile', timezone: 'CLT' },
  { name: 'Egypt', timezone: 'EET' },
  { name: 'Saudi Arabia', timezone: 'AST' },
  { name: 'Malaysia', timezone: 'MYT' },
  { name: 'Indonesia', timezone: 'WIB' },
  { name: 'Thailand', timezone: 'ICT' },
  { name: 'Vietnam', timezone: 'ICT' },
  { name: 'Philippines', timezone: 'PHT' }
];

const PremiumResellerApplication = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    personal: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      country: '',
      timezone: ''
    },
    business: {
      companyName: '',
      businessType: '',
      taxId: '',
      website: '',
      established: ''
    },
    platforms: {
      primary: '',
      secondary: [],
      audienceSize: '',
      monthlyVolume: ''
    },
    package: 'enterprise',
    payment: 'crypto'
  })

  const [stepHeights, setStepHeights] = useState<number[]>([])
  const [countrySearch, setCountrySearch] = useState('')
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)

  // Filter countries based on search
  const filteredCountries = countriesWithTimezones.filter(country =>
    country.name.toLowerCase().includes(countrySearch.toLowerCase())
  )

  // Handle country selection
  const handleCountrySelect = (countryName: string) => {
    const selectedCountry = countriesWithTimezones.find(c => c.name === countryName)
    if (selectedCountry) {
      updateFormData('personal', 'country', countryName)
      updateFormData('personal', 'timezone', selectedCountry.timezone)
      setCountrySearch('')
      setShowCountryDropdown(false)
    }
  }

  // Calculate heights for equal card sizing
  useEffect(() => {
    const calculateHeights = () => {
      const heights: number[] = []
      const steps = document.querySelectorAll('.step-content')
      
      steps.forEach((step, index) => {
        heights[index] = step.scrollHeight
      })
      
      const maxHeight = Math.max(...heights)
      setStepHeights(Array(steps.length).fill(maxHeight))
    }

    // Calculate after render and on resize
    calculateHeights()
    window.addEventListener('resize', calculateHeights)
    
    return () => window.removeEventListener('resize', calculateHeights)
  }, [currentStep])

  const steps = [
    { id: 1, title: 'Personal', subtitle: 'Basic Information' },
    { id: 2, title: 'Business', subtitle: 'Company Details' },
    { id: 3, title: 'Platforms', subtitle: 'Sales Channels' },
    { id: 4, title: 'Package', subtitle: 'Choose Plan' },
    { id: 5, title: 'Review', subtitle: 'Confirm Details' }
  ]

  const packages = [
    {
      id: 'bronze',
      name: 'Bronze',
      price: '$50',
      duration: 'Minimum Recharge',
      features: [
        'Day Key: $1.50',
        'Week Key: $5.00', 
        'Month Key: $10.00',
        'Dedicated Manager',
        'White Label',
        'Custom Integration',
        'SLA Guarantee',
        'Premium Support',
        '24/7 Chat',
        'Standard Dashboard',
        'Email Support'
      ],
      recommended: false,
      color: 'from-amber-600 to-amber-800'
    },
    {
      id: 'platinum',
      name: 'Platinum',
      price: '$70',
      duration: 'Minimum Recharge',
      features: [
        'Day Key: $1.00',
        'Week Key: $4.00',
        'Month Key: $9.00',
        'Dedicated Manager',
        'White Label',
        'Custom Integration',
        'SLA Guarantee',
        'Premium Support',
        '24/7 Chat',
        'Standard Dashboard',
        'Email Support'
      ],
      recommended: false,
      color: 'from-gray-400 to-gray-600'
    },
    {
      id: 'silver',
      name: 'Silver',
      price: '$100',
      duration: 'Minimum Recharge',
      features: [
        'Day Key: $0.70',
        'Week Key: $3.00',
        'Month Key: $8.00',
        'Dedicated Manager',
        'White Label',
        'Custom Integration',
        'SLA Guarantee',
        'Premium Support',
        '24/7 Chat',
        'Standard Dashboard',
        'Email Support'
      ],
      recommended: false,
      color: 'from-gray-300 to-gray-500'
    },
    {
      id: 'gold',
      name: 'Gold (Best Value)',
      price: '$150',
      duration: 'Minimum Recharge',
      features: [
        'Day Key: $0.50',
        'Week Key: $2.00',
        'Month Key: $7.00',
        '🎁 Bonus: +2 Day Keys',
        '🎁 Bonus: +2 Week Keys',
        '🎁 Bonus: +2 Month Keys',
        'Dedicated Manager',
        'White Label',
        'Custom Integration',
        'SLA Guarantee',
        'Premium Support',
        '24/7 Chat',
        'Standard Dashboard',
        'Email Support'
      ],
      recommended: true,
      color: 'from-amber-500 to-yellow-500'
    }
  ]

  const businessTypes = [
    'Sole Proprietorship',
    'LLC', 
    'Corporation',
    'Partnership',
    'Individual'
  ]

  const platforms = [
    'Telegram Channel',
    'Discord Server', 
    'Website',
    'Mobile App',
    'Social Media',
    'Marketplace',
    'Direct Sales'
  ]

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }))
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitted(true)
  }

  return (
    <>
      <Head>
        <title>Become a Vnhax Reseller | Premium Gaming Tools Partnership</title>
        <meta 
          name="description" 
          content="Join Vnhax's elite reseller program. Access premium gaming tools, exclusive margins, and dedicated support. Start your partnership today." 
        />
        <meta 
          name="keywords" 
          content="vnhax reseller, gaming tools partnership, premium reseller program, gaming software, vnhax partnership" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Become a Vnhax Reseller | Premium Gaming Partnership" />
        <meta 
          property="og:description" 
          content="Join Vnhax's elite reseller network. Access exclusive gaming tools, premium margins, and dedicated enterprise support." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/reseller-application" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Vnhax Reseller Application",
              "description": "Apply to become an official Vnhax reseller and join our premium gaming tools partnership program.",
              "url": "https://vnhax.com/reseller-application",
              "mainEntity": {
                "@type": "Form",
                "name": "Reseller Application Form"
              }
            })
          }}
        />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        {/* Background Patterns */}
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>
        
        {/* SVG Background Element */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)]">
          <svg
            width="1512"
            height="1714"
            viewBox="0 0 1512 1714"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2"
          >
            <g clipPath="url(#clip0_143_13)">
              <g filter="url(#filter0_f_143_13)">
                <path
                  d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                  fill="currentColor"
                  className="text-black/10 dark:text-white/10"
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

        <main className="relative z-10 pt-28 sm:pt-32">
          {/* Header */}
          <div className="text-center pb-8 sm:pb-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 border border-black/10 dark:border-white/20 mx-auto"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                PREMIUM RESELLER PROGRAM
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              Become a <span className="text-blue-500">Vnhax</span> Reseller
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed px-4"
            >
              Join our elite network of resellers and unlock exclusive benefits, premium margins, 
              and dedicated enterprise support.
            </motion.p>
          </div>

          {/* Main Container */}
          <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
            <div className="grid lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {/* Sidebar - Steps */}
              <div className="lg:col-span-1">
                <div 
                  className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6 sticky top-24 sm:top-28 transition-all duration-300"
                  style={{ 
                    minHeight: stepHeights[currentStep - 1] ? `${stepHeights[currentStep - 1]}px` : 'auto' 
                  }}
                >
                  <div className="space-y-4 sm:space-y-6">
                    {steps.map((step, index) => (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl cursor-pointer transition-all ${
                          currentStep >= step.id
                            ? 'bg-blue-50 dark:bg-blue-500/20 border border-blue-200 dark:border-blue-500/30'
                            : 'bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/10'
                        }`}
                        onClick={() => setCurrentStep(step.id)}
                      >
                        <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg font-bold text-xs sm:text-sm ${
                          currentStep >= step.id
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-400'
                        }`}>
                          {step.id}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-semibold text-sm sm:text-base truncate ${
                            currentStep >= step.id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                          }`}>
                            {step.title}
                          </div>
                          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                            {step.subtitle}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-gray-50 dark:bg-white/5 rounded-xl">
                    <div className="flex justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <span>Progress</span>
                      <span>{Math.round((currentStep / steps.length) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2">
                      <motion.div 
                        className="bg-blue-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(currentStep / steps.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Form */}
              <div className="lg:col-span-3">
                <div 
                  className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6 lg:p-8 transition-all duration-300"
                  style={{ 
                    minHeight: stepHeights[currentStep - 1] ? `${stepHeights[currentStep - 1]}px` : 'auto' 
                  }}
                >
                  <AnimatePresence mode="wait">
                    {isSubmitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8 sm:py-12 lg:py-16"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-4">
                          Application Submitted!
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-md mx-auto px-4">
                          Welcome to the Vnhax family. Our enterprise team will contact you within 2 hours.
                        </p>
                        <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-4 sm:p-6 max-w-md mx-auto mb-6 sm:mb-8">
                          <h4 className="font-semibold text-black dark:text-white mb-3 sm:mb-4 text-lg">
                            Next Steps
                          </h4>
                          <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 text-left">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                              <span>Dedicated account manager assignment</span>
                            </div>
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                              <span>Onboarding session scheduling</span>
                            </div>
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                              <span>API credentials provisioning</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setIsSubmitted(false)
                            setCurrentStep(1)
                            setFormData({
                              personal: {
                                firstName: '', lastName: '', email: '', phone: '', country: '', timezone: ''
                              },
                              business: {
                                companyName: '', businessType: '', taxId: '', website: '', established: ''
                              },
                              platforms: {
                                primary: '', secondary: [], audienceSize: '', monthlyVolume: ''
                              },
                              package: 'enterprise',
                              payment: 'crypto'
                            })
                          }}
                          className="bg-blue-500 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors text-sm sm:text-base"
                        >
                          Submit Another Application
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key={`step-${currentStep}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        onSubmit={handleSubmit}
                        className="step-content space-y-6 sm:space-y-8"
                      >
                        {/* Step 1: Personal Information */}
                        {currentStep === 1 && (
                          <div className="space-y-6 sm:space-y-8">
                            <div>
                              <h2 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">
                                Personal Information
                              </h2>
                              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                                Tell us about yourself
                              </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  First Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={formData.personal.firstName}
                                  onChange={(e) => updateFormData('personal', 'firstName', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="Enter your first name"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Last Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={formData.personal.lastName}
                                  onChange={(e) => updateFormData('personal', 'lastName', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="Enter your last name"
                                />
                              </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Email Address *
                                </label>
                                <input
                                  type="email"
                                  required
                                  value={formData.personal.email}
                                  onChange={(e) => updateFormData('personal', 'email', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="your@email.com"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Phone Number
                                </label>
                                <input
                                  type="tel"
                                  value={formData.personal.phone}
                                  onChange={(e) => updateFormData('personal', 'phone', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="+1 (555) 000-0000"
                                />
                              </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div className="relative">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Country *
                                </label>
                                <div className="relative">
                                  <input
                                    type="text"
                                    required
                                    value={countrySearch || formData.personal.country}
                                    onChange={(e) => {
                                      setCountrySearch(e.target.value)
                                      setShowCountryDropdown(true)
                                    }}
                                    onFocus={() => setShowCountryDropdown(true)}
                                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base pr-10"
                                    placeholder="Search or select country"
                                  />
                                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                </div>
                                
                                {showCountryDropdown && (
                                  <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                    {filteredCountries.map((country) => (
                                      <div
                                        key={country.name}
                                        className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm text-gray-700 dark:text-gray-300"
                                        onClick={() => handleCountrySelect(country.name)}
                                      >
                                        {country.name}
                                      </div>
                                    ))}
                                    {filteredCountries.length === 0 && (
                                      <div className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                                        No countries found
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Timezone
                                </label>
                                <select
                                  value={formData.personal.timezone}
                                  onChange={(e) => updateFormData('personal', 'timezone', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                >
                                  <option value="">Select Timezone</option>
                                  <option value="EST">Eastern Time (EST)</option>
                                  <option value="PST">Pacific Time (PST)</option>
                                  <option value="GMT">Greenwich Mean Time (GMT)</option>
                                  <option value="CET">Central European Time (CET)</option>
                                  <option value="AEST">Australian Eastern Time (AEST)</option>
                                  <option value="JST">Japan Standard Time (JST)</option>
                                  <option value="IST">Indian Standard Time (IST)</option>
                                  <option value="PKT">Pakistan Standard Time (PKT)</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Step 2: Business Information */}
                        {currentStep === 2 && (
                          <div className="space-y-6 sm:space-y-8">
                            <div>
                              <h2 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">
                                Business Information
                              </h2>
                              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                                Company details and structure
                              </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Company Name
                                </label>
                                <input
                                  type="text"
                                  value={formData.business.companyName}
                                  onChange={(e) => updateFormData('business', 'companyName', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="Your company name"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Business Type *
                                </label>
                                <select
                                  required
                                  value={formData.business.businessType}
                                  onChange={(e) => updateFormData('business', 'businessType', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                >
                                  <option value="">Select Business Type</option>
                                  {businessTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Tax ID / VAT
                                </label>
                                <input
                                  type="text"
                                  value={formData.business.taxId}
                                  onChange={(e) => updateFormData('business', 'taxId', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="Tax identification number"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Website
                                </label>
                                <input
                                  type="url"
                                  value={formData.business.website}
                                  onChange={(e) => updateFormData('business', 'website', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                  placeholder="https://yourcompany.com"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                Year Established
                              </label>
                              <input
                                type="number"
                                value={formData.business.established}
                                onChange={(e) => updateFormData('business', 'established', e.target.value)}
                                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                placeholder="2020"
                                min="1900"
                                max="2024"
                              />
                            </div>
                          </div>
                        )}

                        {/* Step 3: Platforms */}
                        {currentStep === 3 && (
                          <div className="space-y-6 sm:space-y-8">
                            <div>
                              <h2 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">
                                Sales Platforms
                              </h2>
                              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                                Where will you sell our products?
                              </p>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 sm:mb-4">
                                Primary Platform *
                              </label>
                              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                                {platforms.map(platform => (
                                  <label key={platform} className="flex items-center space-x-2 sm:space-x-3 p-3 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 cursor-pointer transition-all">
                                    <input
                                      type="radio"
                                      name="primaryPlatform"
                                      value={platform}
                                      checked={formData.platforms.primary === platform}
                                      onChange={(e) => updateFormData('platforms', 'primary', e.target.value)}
                                      className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                                    />
                                    <span className="text-black dark:text-white text-xs sm:text-sm flex-1">
                                      {platform}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 sm:mb-4">
                                Secondary Platforms
                              </label>
                              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                                {platforms.map(platform => (
                                  <label key={platform} className="flex items-center space-x-2 sm:space-x-3 p-3 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 cursor-pointer transition-all">
                                    <input
                                      type="checkbox"
                                      value={platform}
                                      checked={(formData.platforms.secondary as any).includes(platform)}
                                      onChange={(e) => {
                                        const updated = e.target.checked
                                          ? [...(formData.platforms.secondary as any), platform]
                                          : (formData.platforms.secondary as any).filter((p: string) => p !== platform)
                                        updateFormData('platforms', 'secondary', updated)
                                      }}
                                      className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                                    />
                                    <span className="text-black dark:text-white text-xs sm:text-sm flex-1">
                                      {platform}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Audience Size *
                                </label>
                                <select
                                  required
                                  value={formData.platforms.audienceSize}
                                  onChange={(e) => updateFormData('platforms', 'audienceSize', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                >
                                  <option value="">Select Size</option>
                                  <option value="1k-10k">1,000 - 10,000</option>
                                  <option value="10k-50k">10,000 - 50,000</option>
                                  <option value="50k-100k">50,000 - 100,000</option>
                                  <option value="100k-500k">100,000 - 500,000</option>
                                  <option value="500k+">500,000+</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                                  Monthly Volume
                                </label>
                                <select
                                  value={formData.platforms.monthlyVolume}
                                  onChange={(e) => updateFormData('platforms', 'monthlyVolume', e.target.value)}
                                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                >
                                  <option value="">Expected Volume</option>
                                  <option value="1-50">1-50 keys</option>
                                  <option value="50-200">50-200 keys</option>
                                  <option value="200-500">200-500 keys</option>
                                  <option value="500-1000">500-1,000 keys</option>
                                  <option value="1000+">1,000+ keys</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Step 4: Package Selection */}
                        {currentStep === 4 && (
                          <div className="space-y-6 sm:space-y-8">
                            <div>
                              <h2 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">
                                Choose Your Package
                              </h2>
                              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                                Select the plan that fits your business needs
                              </p>
                            </div>

                            <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6">
                              {packages.map((pkg) => (
                                <motion.div
                                  key={pkg.id}
                                  whileHover={{ scale: 1.02 }}
                                  className={`relative rounded-xl sm:rounded-2xl p-4 sm:p-6 cursor-pointer transition-all ${
                                    formData.package === pkg.id
                                      ? 'bg-blue-50 dark:bg-blue-500/20 border-2 border-blue-500 shadow-lg'
                                      : 'bg-white dark:bg-black/50 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                                  }`}
                                  onClick={() => setFormData(prev => ({...prev, package: pkg.id}))}
                                >
                                  {pkg.recommended && (
                                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                      <div className="bg-yellow-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                                        BEST VALUE
                                      </div>
                                    </div>
                                  )}

                                  <div className="text-center mb-4 sm:mb-6">
                                    <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-2">
                                      {pkg.name}
                                    </h3>
                                    <div className={`text-2xl sm:text-3xl font-semibold bg-gradient-to-r ${pkg.color} bg-clip-text text-transparent`}>
                                      {pkg.price}
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                                      {pkg.duration}
                                    </div>
                                  </div>

                                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                                    {pkg.features.map((feature, index) => (
                                      <li key={index} className="flex items-start text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span className="flex-1">{feature}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  <div className={`w-full py-2 sm:py-3 text-center rounded-lg sm:rounded-xl font-semibold transition-all text-sm sm:text-base ${
                                    formData.package === pkg.id
                                      ? 'bg-blue-500 text-white shadow-lg'
                                      : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
                                  }`}>
                                    {formData.package === pkg.id ? 'Selected' : 'Select Plan'}
                                  </div>
                                </motion.div>
                              ))}
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                              <h4 className="font-semibold text-black dark:text-white mb-3 sm:mb-4 text-base sm:text-lg">
                                Payment Method
                              </h4>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                                {['crypto', 'card', 'bank'].map(method => (
                                  <label key={method} className="flex items-center justify-center p-3 sm:p-4 bg-white dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 cursor-pointer transition-all">
                                    <input
                                      type="radio"
                                      name="payment"
                                      value={method}
                                      checked={formData.payment === method}
                                      onChange={(e) => setFormData(prev => ({...prev, payment: e.target.value}))}
                                      className="w-4 h-4 text-blue-500 focus:ring-blue-500"
                                    />
                                    <span className="text-black dark:text-white text-sm ml-2 sm:ml-3 capitalize">
                                      {method === 'crypto' ? 'Cryptocurrency' : 
                                       method === 'card' ? 'Credit Card' : 'Bank Transfer'}
                                    </span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Step 5: Review */}
                        {currentStep === 5 && (
                          <div className="space-y-6 sm:space-y-8">
                            <div>
                              <h2 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">
                                Review Application
                              </h2>
                              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                                Confirm your details before submitting
                              </p>
                            </div>

                            <div className="space-y-4 sm:space-y-6">
                              <div className="bg-gray-50 dark:bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                <h4 className="font-semibold text-black dark:text-white mb-3 sm:mb-4 text-lg">
                                  Personal Information
                                </h4>
                                <div className="grid md:grid-cols-2 gap-3 sm:gap-4 text-sm">
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Name</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.personal.firstName} {formData.personal.lastName}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Email</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.personal.email}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Phone</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.personal.phone || 'Not provided'}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Location</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.personal.country} ({formData.personal.timezone})
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-gray-50 dark:bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                <h4 className="font-semibold text-black dark:text-white mb-3 sm:mb-4 text-lg">
                                  Business Details
                                </h4>
                                <div className="grid md:grid-cols-2 gap-3 sm:gap-4 text-sm">
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Company</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.business.companyName || 'Not provided'}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Business Type</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.business.businessType}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Platforms</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.platforms.primary}
                                      {(formData.platforms.secondary as any).length > 0 && `, ${(formData.platforms.secondary as any).join(', ')}`}
                                    </div>
                                  </div>
                                  <div>
                                    <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Audience</div>
                                    <div className="text-black dark:text-white font-medium text-sm sm:text-base">
                                      {formData.platforms.audienceSize}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="bg-gray-50 dark:bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                <h4 className="font-semibold text-black dark:text-white mb-3 sm:mb-4 text-lg">
                                  Selected Package
                                </h4>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
                                  <div>
                                    <div className="text-black dark:text-white font-semibold text-base sm:text-lg">
                                      {packages.find(p => p.id === formData.package)?.name} Package
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400 text-sm">
                                      {packages.find(p => p.id === formData.package)?.price}
                                      {packages.find(p => p.id === formData.package)?.duration}
                                    </div>
                                  </div>
                                  <div className="text-blue-500 font-medium text-sm sm:text-base capitalize">
                                    {formData.payment}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Navigation */}
                        <div className="flex justify-between items-center pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700">
                          <button
                            type="button"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all text-sm sm:text-base ${
                              currentStep === 1
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 border border-gray-200 dark:border-gray-700'
                            }`}
                          >
                            Back
                          </button>

                          {currentStep < 5 ? (
                            <button
                              type="button"
                              onClick={nextStep}
                              className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-blue-500 text-white rounded-lg sm:rounded-xl font-semibold hover:bg-blue-600 transition-all shadow-lg text-sm sm:text-base"
                            >
                              Continue
                            </button>
                          ) : (
                            <button
                              type="submit"
                              className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-green-500 text-white rounded-lg sm:rounded-xl font-semibold hover:bg-green-600 transition-all shadow-lg text-sm sm:text-base"
                            >
                              Submit Application
                            </button>
                          )}
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
            
            <div className="mt-16">
              <ContactCard
                className="max-w-6xl mx-auto"
                phones={[
                    { icon: Phone, label: 'Support', value: '+92 335 5448505' },
                    { icon: Phone, label: 'Developer', value: '+92 302 1550385' },
                    { icon: Phone, label: 'General', value: '+447532830145' },
                ]}
                emails={[
                    { icon: Mail, label: 'Sales', value: 'sales@vnhax.site' },
                    { icon: Mail, label: 'Support', value: 'support@vnhax.com' },
                    { icon: Mail, label: 'General', value: 'info@vnhax.com' },
                ]}
              >
                <form className="space-y-4 w-full">
                    <div className="grid grid-cols-2 gap-4">
                        <AnimatedBeamInput placeholder="First Name" />
                        <AnimatedBeamInput placeholder="Last Name" />
                    </div>
                    <AnimatedBeamInput type="email" placeholder="Email Address" />
                    <AnimatedBeamInput placeholder="Subject" />
                    <Textarea placeholder="Your Message" rows={4} className="bg-white dark:bg-gray-900"/>
                    <ShimmerButton
                        type="submit"
                        background="hsl(var(--primary))"
                        className="h-12 w-full rounded-xl hover-shimmer-button flex-shrink-0"
                        >
                        <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center gap-2">
                            <span>Send Message</span>
                            <ArrowRight className="w-4 h-4" />
                        </span>
                    </ShimmerButton>
                </form>
              </ContactCard>
            </div>
          </div>
        </main>
        <NewsletterSection />
        <Footer />
      </div>
    </>
  )
}

export default PremiumResellerApplication

    