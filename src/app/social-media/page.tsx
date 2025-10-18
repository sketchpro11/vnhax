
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
    email: '',
    phone: '',
    country: '',
    primaryPlatform: '',
    platformLink: '',
    followerCount: '',
    engagementRate: '',
    additionalInfo: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [countrySearch, setCountrySearch] = useState('')
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)

  const platforms = [
    'YouTube', 'TikTok', 'Instagram', 'Twitch', 'Facebook', 'Twitter', 'Blog', 'Other'
  ]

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

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  )

  const handleInputChange = (field: string, value: string) => {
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
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitted(true)
  }

  return (
    <>
      <Head>
        <title>Apply as a Content Creator | Vnhax Partnership Program</title>
        <meta name="description" content="Join the Vnhax content creator program. Partner with us to showcase our gaming tools to your audience and earn exclusive rewards." />
        <meta name="keywords" content="vnhax content creator, gaming influencer, tech influencer, partnership program, gaming tools" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Apply as a Content Creator | Vnhax Partnership" />
        <meta property="og:description" content="Partner with Vnhax and bring our cutting-edge gaming tools to your audience. Apply now to join our creator program." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/content-creator" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>
        
        <main className="relative z-10 pt-28 sm:pt-32">
          <div className="text-center pb-8 sm:pb-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 border border-black/10 dark:border-white/20 mx-auto"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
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
              Partner with <span className="text-blue-500">Vnhax</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed px-4"
            >
              Join our exclusive content creator program and showcase our tools to your audience.
            </motion.p>
          </div>

          <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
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
                        Thank you for applying! Our team will review your application and get in touch within 48 hours.
                      </p>
                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({ fullName: '', email: '', phone: '', country: '', primaryPlatform: '', platformLink: '', followerCount: '', engagementRate: '', additionalInfo: '' });
                        }}
                        className="bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors"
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
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">Creator Information</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">Tell us about you and your content.</p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name *</label>
                            <input type="text" required value={formData.fullName} onChange={(e) => handleInputChange('fullName', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="Enter your full name" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address *</label>
                            <input type="email" required value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="your.email@example.com" />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                            <input type="tel" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="+1 (555) 000-0000" />
                          </div>
                          <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Country *</label>
                             <div className="relative">
                              <input type="text" required value={countrySearch || formData.country} onChange={(e) => { setCountrySearch(e.target.value); setShowCountryDropdown(true); }} onFocus={() => setShowCountryDropdown(true)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-10" placeholder="Search or select country" />
                              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            </div>
                            {showCountryDropdown && (
                              <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                {filteredCountries.map((country) => (
                                  <div key={country} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm text-gray-700 dark:text-gray-300" onClick={() => handleCountrySelect(country)}>
                                    {country}
                                  </div>
                                ))}
                                {filteredCountries.length === 0 && <div className="px-4 py-2 text-sm text-gray-500">No countries found</div>}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                         <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-black dark:text-white mb-2">Platform Details</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">Information about your primary content platform.</p>
                        </div>
                         <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Platform *</label>
                                <select required value={formData.primaryPlatform} onChange={(e) => handleInputChange('primaryPlatform', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                                    <option value="">Select Platform</option>
                                    {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Platform Link/URL *</label>
                                <input type="url" required value={formData.platformLink} onChange={(e) => handleInputChange('platformLink', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="https://example.com/your-profile" />
                            </div>
                        </div>
                         <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Follower/Subscriber Count *</label>
                                <input type="text" required value={formData.followerCount} onChange={(e) => handleInputChange('followerCount', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="e.g., 10k, 1.2M" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Average Engagement Rate (%)</label>
                                <input type="text" value={formData.engagementRate} onChange={(e) => handleInputChange('engagementRate', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="e.g., 2.5%" />
                            </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Additional Information</label>
                          <Textarea value={formData.additionalInfo} onChange={(e) => handleInputChange('additionalInfo', e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-gray-700 rounded-xl text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="Tell us more about your content, audience, and why you'd be a great partner." rows={4} />
                        </div>
                      </div>

                      <button type="submit" className="w-full bg-blue-500 text-white py-4 rounded-xl font-semibold hover:bg-blue-600 transition-all shadow-lg text-lg">
                        Submit Application
                      </button>
                    </motion.form>
                  )}
                </div>
           </div>
        </main>
        <NewsletterSection />
        <Footer />
      </div>
    </>
  )
}

export default ContentCreatorApplication;
