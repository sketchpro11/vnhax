'use client'
import React, { useState } from 'react'
import Head from 'next/head'
import HomeHeader from '../header'
import dynamic from 'next/dynamic'
import { ContactCard } from '@/components/ui/contact-card'
import { Phone, Mail, ArrowRight, Search } from 'lucide-react'
import AnimatedBeamInput from '@/components/ui/animated-beam-input'
import ShimmerButton from '@/components/ui/shimmer-button'
import { Textarea } from '@/components/ui/textarea'
import { motion } from 'framer-motion'

const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });

const ContentCreatorApplication = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    whatsappNumber: '',
    discordUsername: '',
    country: '',
    state: '',
    youtubeChannel1: '',
    youtubeChannel2: '',
    pubgUsername: '',
    pubgLevel: '',
    recordingSetup: '',
    agreeToRules: false
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [countrySearch, setCountrySearch] = useState('')
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
    'France', 'Japan', 'Singapore', 'UAE', 'Pakistan', 'India',
    'Brazil', 'China', 'South Africa', 'Mexico', 'Russia',
    'Spain', 'Italy', 'Netherlands', 'Sweden', 'Norway',
    'Denmark', 'Finland', 'Poland', 'Turkey', 'Saudi Arabia',
    'South Korea', 'Indonesia', 'Malaysia', 'Thailand', 'Vietnam',
    'Philippines', 'Egypt', 'Nigeria', 'Kenya', 'Argentina',
    'Chile', 'Colombia', 'Peru', 'Bangladesh', 'Sri Lanka'
  ]

  const recordingSetups = [
    'OBS Studio',
    'Streamlabs',
    'NVIDIA ShadowPlay',
    'AMD ReLive',
    'Xbox Game Bar',
    'Other Software'
  ]

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  )

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCountrySelect = (countryName: string) => {
    setFormData(prev => ({
      ...prev,
      country: countryName
    }))
    setCountrySearch('')
    setShowCountryDropdown(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate PUBG level
    if (formData.pubgLevel && parseInt(formData.pubgLevel) < 40) {
      alert('PUBG account must be at least Level 40 to apply')
      return
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitted(true)
  }

  return (
    <>
      <Head>
        <title>Become a Vnhax Content Creator | YouTube Video Creator</title>
        <meta 
          name="description" 
          content="Apply to become a Vnhax content creator. Create daily YouTube videos and join our elite creator program with premium benefits." 
        />
        <meta 
          name="keywords" 
          content="vnhax content creator, youtube creator, gaming videos, vnhax creator program, pubg content" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Become a Vnhax Content Creator | YouTube Video Program" />
        <meta 
          property="og:description" 
          content="Join Vnhax content creator program. Create daily gaming videos and grow your YouTube channels with our support." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/content-creator-application" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Vnhax Content Creator Application",
              "description": "Apply to become an official Vnhax content creator and join our premium YouTube video creation program.",
              "url": "https://vnhax.com/content-creator-application"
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
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                CONTENT CREATOR PROGRAM
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              Become a <span className="text-green-500">Vnhax</span> Content Creator
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed px-4"
            >
              Join our elite content creator program. Create daily YouTube videos, grow your channels, 
              and earn with Vnhax premium support.
            </motion.p>
          </div>

          {/* Main Container */}
          <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
            <div className="grid lg:grid-cols-4 gap-6 sm:gap-8">
              {/* Rules Section */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sticky top-24">
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                    📋 Content Creator Rules
                  </h3>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-6">
                    Last updated: Saturday, 18 October 2025
                  </div>

                  <div className="space-y-6 text-sm text-gray-700 dark:text-gray-300">
                    <div>
                      <h4 className="font-semibold text-black dark:text-white mb-2">Video Requirements</h4>
                      <ul className="space-y-2 ml-4">
                        <li>• Create 1 high-quality video daily (1080p / 30FPS)</li>
                        <li>• Upload same video on 2 YouTube channels</li>
                        <li>• Use different titles for each channel</li>
                        <li>• Record in full-screen mode only</li>
                        <li>• No specific window recording allowed</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-black dark:text-white mb-2">Branding</h4>
                      <ul className="space-y-2 ml-4">
                        <li>• Both channels must include "VNHAX" brand name</li>
                        <li>• Display official VNHAX logo in videos</li>
                        <li>• Add official description in video description</li>
                        <li>• Pin official links in comments</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-black dark:text-white mb-2">Account Requirements</h4>
                      <ul className="space-y-2 ml-4">
                        <li>• PUBG account must be Level 40+</li>
                        <li>• No guest accounts allowed</li>
                        <li>• Accounts must have weapon/bag skins</li>
                        <li>• Share both video links in Discord</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-black dark:text-white mb-2">Submission</h4>
                      <ul className="space-y-2 ml-4">
                        <li>• Share both YouTube links in Discord</li>
                        <li>• Use designated Discord channel</li>
                        <li>• Submit daily without fail</li>
                      </ul>
                    </div>

                    <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-lg p-3">
                      <p className="text-red-700 dark:text-red-400 text-xs font-semibold">
                        ⚠️ Failure to comply will result in immediate rank removal without notice.
                        No rejoining allowed after removal.
                      </p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-lg p-3">
                      <p className="text-yellow-700 dark:text-yellow-400 text-xs">
                        ℹ️ We are not responsible for any account issues, including bans or restrictions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <div className="lg:col-span-3">
                <div className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">
                        Application Submitted!
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-md mx-auto">
                        Thank you for your interest in becoming a Vnhax content creator. Our team will review your application and contact you within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormData({
                            fullName: '',
                            whatsappNumber: '',
                            discordUsername: '',
                            country: '',
                            state: '',
                            youtubeChannel1: '',
                            youtubeChannel2: '',
                            pubgUsername: '',
                            pubgLevel: '',
                            recordingSetup: '',
                            agreeToRules: false
                          })
                        }}
                        className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
                      >
                        Submit Another Application
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6 sm:space-y-8"
                    >
                      {/* Personal Information */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">Personal Information</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">
                            Basic details about yourself
                          </p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.fullName}
                              onChange={(e) => handleInputChange('fullName', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="Enter your full name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              WhatsApp Number *
                            </label>
                            <input
                              type="tel"
                              required
                              value={formData.whatsappNumber}
                              onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="+1 (555) 000-0000"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              Discord Username *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.discordUsername}
                              onChange={(e) => handleInputChange('discordUsername', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="username#1234"
                            />
                          </div>
                          <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              Country *
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                required
                                value={countrySearch || formData.country}
                                onChange={(e) => {
                                  setCountrySearch(e.target.value)
                                  setShowCountryDropdown(true)
                                }}
                                onFocus={() => setShowCountryDropdown(true)}
                                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base pr-10"
                                placeholder="Search or select country"
                              />
                              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            </div>
                            
                            {showCountryDropdown && (
                              <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                {filteredCountries.map((country) => (
                                  <div
                                    key={country}
                                    className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm text-gray-700 dark:text-gray-300"
                                    onClick={() => handleCountrySelect(country)}
                                  >
                                    {country}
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
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                            State/Province *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.state}
                            onChange={(e) => handleInputChange('state', e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                            placeholder="Enter your state or province"
                          />
                        </div>
                      </div>

                      {/* YouTube Channels */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">YouTube Channels</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">
                            Your YouTube channel details for daily uploads
                          </p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              YouTube Channel 1 Link *
                            </label>
                            <input
                              type="url"
                              required
                              value={formData.youtubeChannel1}
                              onChange={(e) => handleInputChange('youtubeChannel1', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="https://youtube.com/channel/..."
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              YouTube Channel 2 Link *
                            </label>
                            <input
                              type="url"
                              required
                              value={formData.youtubeChannel2}
                              onChange={(e) => handleInputChange('youtubeChannel2', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="https://youtube.com/channel/..."
                            />
                          </div>
                        </div>
                      </div>

                      {/* PUBG Account & Recording Setup */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">Gaming & Recording Setup</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">
                            Your PUBG account and recording configuration
                          </p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              PUBG Username *
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.pubgUsername}
                              onChange={(e) => handleInputChange('pubgUsername', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="Your PUBG username"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                              PUBG Account Level *
                            </label>
                            <input
                              type="number"
                              required
                              min="40"
                              value={formData.pubgLevel}
                              onChange={(e) => handleInputChange('pubgLevel', e.target.value)}
                              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                              placeholder="Minimum Level 40"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                            Recording Software *
                          </label>
                          <select
                            required
                            value={formData.recordingSetup}
                            onChange={(e) => handleInputChange('recordingSetup', e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-lg sm:rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm sm:text-base"
                          >
                            <option value="">Select Recording Software</option>
                            {recordingSetups.map(setup => (
                              <option key={setup} value={setup}>{setup}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Agreement */}
                      <div className="bg-gray-50 dark:bg-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                        <label className="flex items-start space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            checked={formData.agreeToRules}
                            onChange={(e) => handleInputChange('agreeToRules', e.target.checked)}
                            className="w-4 h-4 text-green-500 focus:ring-green-500 mt-1 flex-shrink-0"
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            I have read and agree to follow all Vnhax Content Creator Rules. I understand that 
                            violation of these rules may result in permanent removal from the program without notice.
                            By submitting this application, I agree to the{' '}
                            <a href="https://vnhax.site/terms" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">
                              Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="https://vnhax.site/privacy" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">
                              Privacy Policy
                            </a>{' '}
                            of Vnhax. I confirm my PUBG account meets all requirements.
                          </span>
                        </label>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="w-full bg-green-500 text-white py-3 sm:py-4 rounded-xl font-semibold hover:bg-green-600 transition-all shadow-lg text-base sm:text-lg"
                      >
                        Submit Content Creator Application
                      </button>
                    </motion.form>
                  )}
                </div>
              </div>
            </div>
            
            {/* Contact Section */}
            <div className="mt-16">
              <ContactCard
                className="max-w-6xl mx-auto"
                phones={[
                    { icon: Phone, label: 'Support', value: '+92 335 5448505' },
                    { icon: Phone, label: 'Developer', value: '+92 302 1550385' },
                    { icon: Phone, label: 'General', value: '+44 7532 830145' },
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

export default ContentCreatorApplication
