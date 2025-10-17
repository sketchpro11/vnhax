'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Shield, Mail, Phone, MapPin, Globe } from 'lucide-react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'

export default function PrivacyPolicy() {
  const currentDate = "Saturday, 18 October 2025"
  const companyAddress = "Street: 4 The Beeches, Woodville, Glanmire, Ireland"

  return (
    <>
      <Head>
        <title>Privacy Policy | Vnhax - Gaming Tools & Services</title>
        <meta 
          name="description" 
          content="Vnhax Privacy Policy. Learn how we collect, use, and protect your personal information when you use our gaming tools and services." 
        />
        <meta 
          name="keywords" 
          content="vnhax privacy policy, data protection, gaming tools privacy, vnhax terms" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Privacy Policy | Vnhax" />
        <meta 
          property="og:description" 
          content="Learn how Vnhax protects your privacy and handles your personal information." 
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/privacy-policy" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Privacy Policy",
              "description": "Vnhax Privacy Policy outlining data collection and usage practices",
              "url": "https://vnhax.com/privacy-policy",
              "datePublished": "2025-02-21",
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
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                PRIVACY & SECURITY
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              Privacy <span className="text-primary">Policy</span>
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
                <strong>Location:</strong> {companyAddress}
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
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                  This Privacy Policy outlines our practices regarding the collection, use, and disclosure of your 
                  information when you use our service, along with your privacy rights and legal protections.
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                  By using our service, you consent to the collection and use of information in accordance with this policy.
                </p>
              </section>

              {/* Definitions */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Definitions
                </h2>
                
                <div className="space-y-6">
                  {[
                    {
                      term: "Account",
                      definition: "A unique account created for you to access our service."
                    },
                    {
                      term: "Company",
                      definition: "Refers to Vnhax, located in Shams Colony H-13, Islamabad."
                    },
                    {
                      term: "Cookies",
                      definition: "Small files placed on your device to track browsing activity."
                    },
                    {
                      term: "Personal Data",
                      definition: "Any information that can identify an individual."
                    },
                    {
                      term: "You",
                      definition: "The individual or entity using the service."
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                      <dt className="flex-1 text-black dark:text-white font-semibold text-sm sm:text-base min-w-0">
                        {item.term}:
                      </dt>
                      <dd className="flex-2 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </div>
              </section>

              {/* Data Collection */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Data Collection
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                  We may collect personal data including:
                </p>
                
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6">
                  <ul className="space-y-2 text-sm sm:text-base text-gray-600 dark:text-gray-300">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      Email address
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      Phone number
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      Address, City, ZIP/Postal code
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      Usage Data
                    </li>
                  </ul>
                </div>
              </section>

              {/* Use of Data */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Use of Data
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                  We may use your personal data for:
                </p>
                
                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 sm:p-6">
                  <ul className="space-y-3 text-sm sm:text-base text-gray-600 dark:text-gray-300">
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                      <span>Maintaining our service</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                      <span>Managing your account</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                      <span>Contacting you with updates</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Children's Privacy */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Children's Privacy
                </h2>
                
                <div className="bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 rounded-xl p-4 sm:p-6">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    Our service is not intended for anyone under 18. If you believe we have collected personal data from your child, please contact us immediately.
                  </p>
                </div>
              </section>

              {/* Changes to Policy */}
              <section className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Changes to This Policy
                </h2>
                
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 sm:p-6">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    We may update our Privacy Policy periodically. Changes will be posted on this page.
                  </p>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                  Contact Vnhax
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  If you have any questions or concerns about this Privacy Policy, please contact us:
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

                {/* Last Updated Note */}
                <div className="mt-8 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-gray-700">
                  <p className="text-center text-gray-500 dark:text-gray-400 text-xs sm:text-sm">
                    This Privacy Policy was last updated on {currentDate} and is effective immediately.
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

    