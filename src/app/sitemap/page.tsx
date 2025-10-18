
'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { 
  Globe, 
  FileText, 
  Shield, 
  BookOpen, 
  Download, 
  Users, 
  Settings, 
  HelpCircle, 
  Mail, 
  ArrowRight,
  ExternalLink,
  Search,
  MapPin
} from 'lucide-react'
import { useState, useMemo } from 'react'

export default function SitemapPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const siteStructure = [
    {
      category: "Main Pages",
      icon: Globe,
      color: "from-blue-500 to-blue-600",
      pages: [
        { name: "Home", path: "/", description: "Welcome to Vnhax - Gaming Optimization Tools", lastUpdated: "2025-03-18" },
        { name: "About Us", path: "/about", description: "Learn about Vnhax mission and team", lastUpdated: "2025-03-15" },
        { name: "Features", path: "/features", description: "Explore our gaming optimization features", lastUpdated: "2025-03-12" },
        { name: "Pricing", path: "/pricing", description: "View our pricing plans and packages", lastUpdated: "2025-03-10" }
      ]
    },
    {
      category: "Products & Services",
      icon: Download,
      color: "from-green-500 to-green-600",
      pages: [
        { name: "Software Download", path: "/download", description: "Download Vnhax optimization software", lastUpdated: "2025-03-18" },
        { name: "Premium Courses", path: "/courses", description: "Free premium gaming courses", lastUpdated: "2025-03-16" },
        { name: "Reseller Program", path: "/reseller", description: "Become a Vnhax reseller", lastUpdated: "2025-03-15" },
        { name: "API Documentation", path: "/api-docs", description: "Developer API documentation", lastUpdated: "2025-03-12" }
      ]
    },
    {
      category: "Legal & Policies",
      icon: Shield,
      color: "from-purple-500 to-purple-600",
      pages: [
        { name: "Privacy Policy", path: "/privacy-policy", description: "How we protect your data", lastUpdated: "2025-02-21" },
        { name: "Terms of Service", path: "/terms-of-service", description: "User agreement and terms", lastUpdated: "2025-10-18" },
        { name: "Disclaimer", path: "/disclaimer", description: "Legal disclaimer information", lastUpdated: "2025-10-18" },
        { name: "Cookie Policy", path: "/cookie-policy", description: "Our cookie usage policy", lastUpdated: "2025-03-01" }
      ]
    },
    {
      category: "Support & Help",
      icon: HelpCircle,
      color: "from-orange-500 to-orange-600",
      pages: [
        { name: "Help Center", path: "/help", description: "Get help and support", lastUpdated: "2025-03-17" },
        { name: "Contact Us", path: "/contact", description: "Get in touch with our team", lastUpdated: "2025-03-15" },
        { name: "FAQ", path: "/faq", description: "Frequently asked questions", lastUpdated: "2025-03-14" },
        { name: "Tutorials", path: "/tutorials", description: "Step-by-step guides", lastUpdated: "2025-03-12" }
      ]
    },
    {
      category: "Company Information",
      icon: Users,
      color: "from-red-500 to-red-600",
      pages: [
        { name: "Our Team", path: "/team", description: "Meet the Vnhax team", lastUpdated: "2025-03-10" },
        { name: "Careers", path: "/careers", description: "Join our team", lastUpdated: "2025-03-08" },
        { name: "Blog", path: "/blog", description: "Latest news and updates", lastUpdated: "2025-03-18" },
        { name: "Press Kit", path: "/press", description: "Media and press resources", lastUpdated: "2025-03-05" }
      ]
    },
    {
      category: "Technical Resources",
      icon: Settings,
      color: "from-teal-500 to-teal-600",
      pages: [
        { name: "Changelog", path: "/changelog", description: "Product updates and changes", lastUpdated: "2025-03-18" },
        { name: "System Requirements", path: "/requirements", description: "Software requirements", lastUpdated: "2025-03-15" },
        { name: "Compatibility", path: "/compatibility", description: "Supported games and systems", lastUpdated: "2025-03-12" },
        { name: "Troubleshooting", path: "/troubleshooting", description: "Common issues and solutions", lastUpdated: "2025-03-10" }
      ]
    }
  ]

  const quickLinks = [
    { name: "Latest Software Update", path: "/download", icon: Download, badge: "v2.5.0" },
    { name: "Premium Courses", path: "/courses", icon: BookOpen, badge: "Free" },
    { name: "Reseller Application", path: "/reseller", icon: Users, badge: "Join" },
    { name: "Support Center", path: "/help", icon: HelpCircle, badge: "24/7" }
  ]

  const filteredStructure = useMemo(() => {
    if (!searchTerm) return siteStructure

    return siteStructure.map(category => ({
      ...category,
      pages: category.pages.filter(page => 
        page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.path.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(category => category.pages.length > 0)
  }, [searchTerm])

  const allPages = useMemo(() => {
    return siteStructure.flatMap(category => 
      category.pages.map(page => ({
        ...page,
        category: category.category
      }))
    )
  }, [])

  const lastUpdated = useMemo(() => {
    const dates = allPages.map(page => new Date(page.lastUpdated))
    return new Date(Math.max(...dates)).toISOString().split('T')[0]
  }, [allPages])

  return (
    <>
      <Head>
        <title>Sitemap | Vnhax - Complete Website Directory</title>
        <meta 
          name="description" 
          content="Complete sitemap of Vnhax website. Find all pages, features, legal documents, and support resources in one organized directory." 
        />
        <meta 
          name="keywords" 
          content="vnhax sitemap, website directory, page index, navigation, site structure, gaming tools" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Sitemap | Vnhax - Complete Website Directory" />
        <meta 
          property="og:description" 
          content="Explore the complete structure of Vnhax website with our detailed sitemap and directory." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://vnhax.com/sitemap" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://vnhax.com/sitemap" />
        
        {/* Structured Data for Sitemap */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "Vnhax Website Sitemap",
              "description": "Complete directory of all pages on Vnhax website",
              "numberOfItems": allPages.length,
              "lastUpdated": lastUpdated,
              "itemListElement": allPages.map((page, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                  "@type": "WebPage",
                  "name": page.name,
                  "description": page.description,
                  "url": `https://vnhax.com${page.path}`,
                  "dateModified": page.lastUpdated
                }
              }))
            })
          }}
        />

        {/* Adsense Optimization */}
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        />
        <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXXXXXX" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        {/* Background Patterns - Consistent with other pages */}
        <div className="fixed inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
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

        <div className="relative z-10">
          {/* Hero Section */}
          <section className="pt-8 sm:pt-12 pb-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 mx-auto"
              >
                <MapPin className="w-4 h-4" />
                WEBSITE DIRECTORY
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Website <span className="text-blue-500">Sitemap</span>
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Complete directory of all pages and resources available on Vnhax
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 max-w-4xl mx-auto mb-8"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-500 mb-1">{allPages.length}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Total Pages</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-500 mb-1">{siteStructure.length}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Categories</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-500 mb-1">{lastUpdated}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Last Updated</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-500 mb-1">100%</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Mobile Friendly</div>
                  </div>
                </div>
              </motion.div>

              {/* Quick Links - Mobile Optimized */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="max-w-4xl mx-auto"
              >
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center sm:text-left">
                  Popular Pages
                </h2>
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
                  {quickLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.path}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <link.icon className="w-5 h-5 text-blue-500" />
                        <span className="bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 text-xs px-2 py-1 rounded-full font-semibold">
                          {link.badge}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-blue-500 transition-colors">
                        {link.name}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-gray-400 mt-2 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Main Content */}
          <section className="pb-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              {/* Search Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      Find Pages Quickly
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Search through all {allPages.length} pages on our website
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Last updated: {lastUpdated}
                  </div>
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search pages, descriptions, or paths..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>

                {/* Search Results Info */}
                {searchTerm && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 p-3 bg-blue-50 dark:bg-blue-500/10 rounded-lg border border-blue-200 dark:border-blue-500/20"
                  >
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Found {filteredStructure.reduce((acc, cat) => acc + cat.pages.length, 0)} pages matching "{searchTerm}"
                    </p>
                  </motion.div>
                )}
              </motion.div>

              {/* Sitemap Structure */}
              <div className="space-y-8">
                {filteredStructure.map((category, categoryIndex) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: categoryIndex * 0.1 }}
                    className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden"
                  >
                    {/* Category Header */}
                    <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                          <category.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{category.category}</h3>
                          <p className="text-white/80 text-sm">
                            {category.pages.length} pages in this category
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pages Grid */}
                    <div className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {category.pages.map((page, pageIndex) => (
                          <motion.a
                            key={page.path}
                            href={page.path}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (categoryIndex * 0.1) + (pageIndex * 0.05) }}
                            className="group block p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-md transition-all duration-300"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors text-sm sm:text-base">
                                {page.name}
                              </h4>
                              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-1" />
                            </div>
                            
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2 leading-relaxed">
                              {page.description}
                            </p>
                            
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                              <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                                {page.path}
                              </span>
                              <span>Updated: {page.lastUpdated}</span>
                            </div>
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* No Results */}
              {filteredStructure.length === 0 && searchTerm && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No pages found
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500 mb-4">
                    No pages matching "{searchTerm}" were found
                  </p>
                  <button
                    onClick={() => setSearchTerm('')}
                    className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                  >
                    Clear Search
                  </button>
                </motion.div>
              )}

              {/* SEO & Adsense Friendly CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-12 text-center"
              >
                <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-6 sm:p-8 text-white">
                  <Globe className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl sm:text-2xl font-bold mb-4">Missing Something?</h3>
                  <p className="text-blue-100 mb-6 text-sm sm:text-base max-w-2xl mx-auto">
                    Can't find what you're looking for? Contact our support team for assistance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="/contact"
                      className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-2 justify-center"
                    >
                      <Mail className="w-4 h-4" />
                      Contact Support
                    </a>
                    <a
                      href="/help"
                      className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 inline-flex items-center gap-2 justify-center"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Help Center
                    </a>
                  </div>
                </div>

                {/* Adsense Placeholder */}
                <div className="mt-8 bg-gray-100 dark:bg-gray-800 rounded-lg p-8 text-center">
                  <div className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                    Advertisement
                  </div>
                  <div className="bg-gray-200 dark:bg-gray-700 rounded h-32 flex items-center justify-center">
                    <span className="text-gray-400 dark:text-gray-500 text-sm">
                      Google Adsense Banner
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
