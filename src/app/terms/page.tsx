
'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { FileText, Mail, Phone, MapPin, Globe, Shield, AlertTriangle } from 'lucide-react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'

export default function TermsOfService() {
  const currentDate = "Saturday, 18 October 2025"
  const companyLocation = "Street: 4 The Beeches, Woodville, Glanmire, Ireland"

  return (
    <>
      <Head>
        <title>Terms of Service | Vnhax - Gaming Tools & Services</title>
        <meta 
          name="description" 
          content="Vnhax Terms of Service. Learn about user agreements, responsibilities, prohibited activities, and limitations of liability for our gaming services." 
        />
        <meta 
          name="keywords" 
          content="vnhax terms of service, user agreement, gaming tools terms, vnhax policies" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Terms of Service | Vnhax" />
        <meta 
          property="og:description" 
          content="Read Vnhax Terms of Service to understand your rights and responsibilities when using our gaming tools and services." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/terms-of-service" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Terms of Service",
              "description": "Vnhax Terms of Service outlining user agreements and responsibilities",
              "url": "https://vnhax.com/terms-of-service",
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
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                TERMS & CONDITIONS
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              Terms of <span className="text-primary">Service</span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-primary/10 rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto border border-primary/20"
            >
              <p className="text-muted-foreground text-sm sm:text-base mb-3">
                <strong>Last updated:</strong> {currentDate}
              </p>
              <p className="text-muted-foreground text-sm sm:text-base">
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
              {/* Introduction */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Introduction
                </h2>
                
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    Welcome to <strong className="text-primary">Vnhax</strong>! These Terms of Use govern your access to and use of our services, including our website and any related content.
                  </p>
                </div>
              </section>

              {/* User Agreement */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  User Agreement
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 p-4 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-200 dark:border-green-500/20">
                    <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        By accessing our services, you agree to comply with these Terms. If you do not agree, please do not use our services.
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3 p-4 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">18+</span>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                          You must be at least 18 years old to use our services.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-purple-50 dark:bg-purple-500/10 rounded-lg border border-purple-200 dark:border-purple-500/20">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                          You agree to provide accurate information when creating an account.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* User Responsibilities */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  User Responsibilities
                </h2>
                
                <div className="bg-amber-50 dark:bg-amber-500/10 rounded-xl p-4 sm:p-6 border border-amber-200 dark:border-amber-500/20">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                    You are responsible for maintaining the confidentiality of your account and password. You agree to:
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        Notify us immediately of any unauthorized use of your account.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        Take responsibility for all activities that occur under your account.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Prohibited Activities */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Prohibited Activities
                </h2>
                
                <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-4 sm:p-6 border border-red-200 dark:border-red-500/20">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                    You agree not to engage in any of the following prohibited activities:
                  </p>
                  
                  <div className="space-y-4">
                    {[
                      "Using the service for any unlawful purpose or in violation of any applicable laws or regulations.",
                      "Attempting to gain unauthorized access to the service, user accounts, or computer systems or networks connected to the service.",
                      "Interfering with the operation of the service or any user's enjoyment of the service.",
                      "Impersonating any person or entity or misrepresenting your affiliation with any person or entity."
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-white dark:bg-black/20 rounded-lg">
                        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                          {activity}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Limitations of Liability */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Limitations of Liability
                </h2>
                
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed text-center">
                    To the fullest extent permitted by law, <strong className="text-primary">Vnhax</strong> will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services.
                  </p>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Contact Vnhax
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  If you have any questions or concerns about this User Agreement, please contact us:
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
                    <div className="flex items-start space-x-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 flex-shrink-0" />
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

                {/* Agreement Acceptance */}
                <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-center text-muted-foreground text-sm sm:text-base">
                        By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Last Updated Note */}
                <div className="mt-6 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                  <p className="text-center text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                    These Terms of Service were last updated on {currentDate} and are effective immediately.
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
