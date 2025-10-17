'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { AlertTriangle, Mail, Phone, MapPin, Globe, FileText, ExternalLink } from 'lucide-react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'

export default function Disclaimer() {
  const currentDate = "Saturday, 18 October 2025"
  const companyLocation = "Street: 4 The Beeches, Woodville, Glanmire, Ireland"

  return (
    <>
      <Head>
        <title>Disclaimer | Vnhax - Gaming Tools & Services</title>
        <meta 
          name="description" 
          content="Vnhax Disclaimer. Important legal information about software usage, limitations of liability, and general terms for our gaming optimization tools." 
        />
        <meta 
          name="keywords" 
          content="vnhax disclaimer, software usage terms, liability limitations, gaming tools legal" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Disclaimer | Vnhax" />
        <meta 
          property="og:description" 
          content="Important legal disclaimer for Vnhax gaming optimization tools and services." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/disclaimer" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Disclaimer",
              "description": "Vnhax Disclaimer outlining software usage terms and limitations of liability",
              "url": "https://vnhax.com/disclaimer",
              "datePublished": "2025-10-18",
              "publisher": {
                "@type": "Organization",
                "name": "Vnhax",
                "url": "https://vnhax.com"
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

        <main className="relative z-10 pt-24 sm:pt-32">
          {/* Header */}
          <div className="text-center pt-12 sm:pt-16 pb-8 sm:pb-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 border border-black/10 dark:border-white/20 mx-auto"
            >
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                LEGAL DISCLAIMER
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              Legal <span className="text-amber-500">Disclaimer</span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-amber-50 dark:bg-amber-500/10 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto border border-amber-200 dark:border-amber-500/20"
            >
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-3">
                <strong>Last updated:</strong> {currentDate}
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                <strong>Location:</strong> {companyLocation}
              </p>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 lg:p-12"
            >
              {/* General Information */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  General Information
                </h2>
                
                <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-500/20">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                    The information provided on <strong className="text-blue-500">Vnhax</strong> is for general informational purposes only. While we strive to keep the content accurate and up to date, we make no representations or warranties of any kind, express or implied, regarding the completeness, accuracy, reliability, suitability, or availability of any information, products, or services on our website.
                  </p>
                  
                  <div className="flex items-start space-x-3 p-3 bg-white dark:bg-black/20 rounded-lg mt-4">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                      All content is provided "as is" without warranty of any kind.
                    </p>
                  </div>
                </div>
              </section>

              {/* Software Usage */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Software Usage
                </h2>
                
                <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-4 sm:p-6 border border-green-200 dark:border-green-500/20">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                    Our software is designed solely for optimization and performance enhancement. <strong className="text-green-500">Vnhax</strong> does not promote, endorse, or support any illegal, unethical, or game-breaking activities.
                  </p>
                  
                  <div className="bg-amber-50 dark:bg-amber-500/10 rounded-lg p-4 mt-4 border border-amber-200 dark:border-amber-500/20">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-semibold">
                          User Responsibility
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-1">
                          Users are solely responsible for ensuring compliance with the terms and policies of any third-party platforms or services they use.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Limitation of Liability */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Limitation of Liability
                </h2>
                
                <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-4 sm:p-6 border border-red-200 dark:border-red-500/20">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                        In no event shall <strong className="text-red-500">Vnhax</strong>, its owners, affiliates, or partners be held liable for any loss or damage, including without limitation indirect or consequential loss, arising out of or in connection with the use of our software or website.
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="text-center p-3 bg-white dark:bg-black/20 rounded-lg">
                      <div className="text-red-500 font-semibold text-sm mb-1">No Warranty</div>
                      <div className="text-gray-600 dark:text-gray-300 text-xs">Software provided without warranties</div>
                    </div>
                    <div className="text-center p-3 bg-white dark:bg-black/20 rounded-lg">
                      <div className="text-red-500 font-semibold text-sm mb-1">User Risk</div>
                      <div className="text-gray-600 dark:text-gray-300 text-xs">Users assume all responsibility</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* External Links */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  External Links
                </h2>
                
                <div className="bg-purple-50 dark:bg-purple-500/10 rounded-xl p-4 sm:p-6 border border-purple-200 dark:border-purple-500/20">
                  <div className="flex items-start space-x-3 mb-4">
                    <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        Our website may contain links to third-party websites. These links are provided for your convenience only.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-black/20 rounded-lg p-4 border border-purple-200 dark:border-purple-500/20">
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                      <strong className="text-purple-500">Vnhax</strong> has no control over the content or availability of those external sites and does not take responsibility for them.
                    </p>
                  </div>
                </div>
              </section>

              {/* Changes to Disclaimer */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Changes to This Disclaimer
                </h2>
                
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-center space-x-3">
                    <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                      We reserve the right to update or change this Disclaimer at any time without prior notice.
                    </p>
                  </div>
                  
                  <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-500/20">
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                      <strong>Continued use</strong> of our website or services after changes are made constitutes your acceptance of the revised Disclaimer.
                    </p>
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Contact Vnhax
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  If you have any questions about this Disclaimer, please contact us:
                </p>

                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                  {/* Contact Methods */}
                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-4">
                      Contact Methods
                    </h3>
                    
                    {/* WhatsApp */}
                    <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-200 dark:border-green-500/20">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                          WhatsApp
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm space-y-1">
                          <div>+92 335 5448505</div>
                          <div>+92 302 1550385</div>
                          <div>+44 7532 830145</div>
                        </div>
                      </div>
                    </div>

                    {/* Emails */}
                    <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-500/10 rounded-lg border border-blue-200 dark:border-blue-500/20">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                          Email Addresses
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm space-y-1">
                          <div><strong>Sales:</strong> sales@vnhax.site</div>
                          <div><strong>Support:</strong> support@vnhax.com</div>
                          <div><strong>General:</strong> info@vnhax.com</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Addresses */}
                  <div className="space-y-4">
                    <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-white mb-4">
                      Our Locations
                    </h3>
                    
                    {/* Pakistan Address */}
                    <div className="flex items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-500/10 rounded-lg border border-purple-200 dark:border-purple-500/20">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                          Pakistan Office
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                          Shams Colony H-13, Islamabad, Pakistan, 46000
                        </div>
                      </div>
                    </div>

                    {/* Ireland Address */}
                    <div className="flex items-start space-x-3 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-500/20">
                      <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-black dark:text-white font-medium text-sm sm:text-base mb-1">
                          Ireland Office
                        </div>
                        <div className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                          Street: 4 The Beeches, Woodville, Glanmire, Ireland
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/20">
                  <div className="flex items-center justify-center space-x-3">
                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="text-center text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                        By using our services, you acknowledge that you have read, understood, and agree to be bound by this Disclaimer.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Last Updated Note */}
                <div className="mt-6 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                  <p className="text-center text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                    This Disclaimer was last updated on {currentDate} and is effective immediately.
                  </p>
                </div>
              </section>
            </motion.div>
          </div>
          <NewsletterSection />
          <Footer />
        </main>
      </div>
    </>
  )
}
