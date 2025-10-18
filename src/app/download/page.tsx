'use client'
import React, { useState } from 'react'
import Head from 'next/head'
import HomeHeader from '../header'
import dynamic from 'next/dynamic'
import { ContactCard } from '@/components/ui/contact-card'
import { Phone, Mail, ArrowRight, Download, ExternalLink } from 'lucide-react'
import AnimatedBeamInput from '@/components/ui/animated-beam-input'
import ShimmerButton from '@/components/ui/shimmer-button'
import { Textarea } from '@/components/ui/textarea'
import { motion } from 'framer-motion'

const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });

const DownloadsPage = () => {
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set())

  const downloadItems = [
    // Left Side - 7 Items (exactly as in your image)
    {
      id: 'whax-camedriver',
      title: 'WHAX CAMEDRIVER',
      description: 'Advanced camera driver for enhanced gaming experience and optimized performance',
      icon: '📷',
      downloadUrl: '/downloads/whax-camedriver.zip',
      fileSize: '45.2 MB',
      version: 'v2.1.4',
      category: 'Drivers'
    },
    {
      id: 'ad-runtime-tools',
      title: 'AD RUNTIME TOOLS',
      description: 'Essential runtime tools for ad management and performance optimization',
      icon: '⚡',
      downloadUrl: '/downloads/ad-runtime-tools.exe',
      fileSize: '32.7 MB',
      version: 'v1.8.2',
      category: 'Tools'
    },
    {
      id: 'dryice-spoofer-tool',
      title: 'DRYICE SPOOFER TOOL',
      description: 'Advanced hardware spoofer for enhanced privacy and security',
      icon: '❄️',
      downloadUrl: '/downloads/dryice-spoofer.zip',
      fileSize: '68.9 MB',
      version: 'v3.0.1',
      category: 'Security'
    },
    {
      id: 'internet-socket-reset',
      title: 'INTERNET SOCKET RESET',
      description: 'Network socket reset tool for fixing connection issues and optimizing speed',
      icon: '🌐',
      downloadUrl: '/downloads/socket-reset.exe',
      fileSize: '15.3 MB',
      version: 'v1.2.0',
      category: 'Network'
    },
    {
      id: 'pubg-game-versions',
      title: 'PUBG GAME VERSIONS',
      description: 'Latest PUBG game versions and updates with optimized configurations',
      icon: '🎮',
      downloadUrl: '/downloads/pubg-versions.zip',
      fileSize: '2.1 GB',
      version: 'v2.9.4',
      category: 'Games'
    },
    {
      id: 'windows-10',
      title: 'DOWNLOAD WINDOWS 10',
      description: 'Official Windows 10 ISO with optimized gaming performance settings',
      icon: '🪟',
      downloadUrl: 'https://www.microsoft.com/software-download/windows10',
      fileSize: '4.8 GB',
      version: '22H2',
      category: 'OS',
      external: true
    },
    {
      id: 'windows-11',
      title: 'DOWNLOAD WINDOWS 11',
      description: 'Latest Windows 11 ISO with enhanced gaming features and security',
      icon: '🪟',
      downloadUrl: 'https://www.microsoft.com/software-download/windows11',
      fileSize: '5.1 GB',
      version: '23H2',
      category: 'OS',
      external: true
    },
    
    // Right Side - 7 Additional Items (to make 14 total)
    {
      id: 'game-booster',
      title: 'GAME BOOSTER PRO',
      description: 'Optimize system performance for maximum gaming FPS',
      icon: '🚀',
      downloadUrl: '/downloads/game-booster.zip',
      fileSize: '28.5 MB',
      version: 'v1.5.3',
      category: 'Performance'
    },
    {
      id: 'network-accelerator',
      title: 'NETWORK ACCELERATOR',
      description: 'Reduce ping and latency for smoother online gaming',
      icon: '📡',
      downloadUrl: '/downloads/network-accelerator.exe',
      fileSize: '12.8 MB',
      version: 'v2.0.1',
      category: 'Network'
    },
    {
      id: 'audio-enhancer',
      title: 'AUDIO ENHANCER',
      description: 'Enhance game audio quality and spatial sound',
      icon: '🔊',
      downloadUrl: '/downloads/audio-enhancer.zip',
      fileSize: '24.3 MB',
      version: 'v1.2.7',
      category: 'Audio'
    },
    {
      id: 'graphics-optimizer',
      title: 'GRAPHICS OPTIMIZER',
      description: 'Optimize graphics settings for better visual quality',
      icon: '🖼️',
      downloadUrl: '/downloads/graphics-optimizer.zip',
      fileSize: '89.6 MB',
      version: 'v3.1.0',
      category: 'Graphics'
    },
    {
      id: 'system-cleaner',
      title: 'SYSTEM CLEANER',
      description: 'Clean temporary files and optimize system performance',
      icon: '🧹',
      downloadUrl: '/downloads/system-cleaner.exe',
      fileSize: '18.9 MB',
      version: 'v2.4.1',
      category: 'Tools'
    },
    {
      id: 'fps-unlocker',
      title: 'FPS UNLOCKER',
      description: 'Unlock FPS limits and achieve higher frame rates',
      icon: '💫',
      downloadUrl: '/downloads/fps-unlocker.zip',
      fileSize: '8.7 MB',
      version: 'v1.0.3',
      category: 'Performance'
    },
    {
      id: 'mouse-optimizer',
      title: 'MOUSE OPTIMIZER',
      description: 'Optimize mouse sensitivity and polling rate',
      icon: '🖱️',
      downloadUrl: '/downloads/mouse-optimizer.exe',
      fileSize: '6.5 MB',
      version: 'v1.8.2',
      category: 'Hardware'
    }
  ]

  const leftItems = downloadItems.slice(0, 7)
  const rightItems = downloadItems.slice(7, 14)

  const handleCardFlip = (cardId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(cardId)) {
        newSet.delete(cardId)
      } else {
        newSet.add(cardId)
      }
      return newSet
    })
  }

  const handleDownload = (item: any, e: React.MouseEvent) => {
    e.stopPropagation()
    if (item.external) {
      window.open(item.downloadUrl, '_blank', 'noopener,noreferrer')
    } else {
      // Simulate download
      const link = document.createElement('a')
      link.href = item.downloadUrl
      link.download = item.title.toLowerCase().replace(/\s+/g, '-') + '.zip'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <>
      <Head>
        <title>Downloads - Vnhax Tools & Drivers | Free Gaming Software</title>
        <meta 
          name="description" 
          content="Download Vnhax gaming tools, drivers, and software. Free downloads for WHAX CAMEDRIVER, DRYICE SPOOFER, PUBG versions, and Windows OS." 
        />
        <meta 
          name="keywords" 
          content="vnhax download, whax camedriver, dryice spoofer, gaming tools, free drivers, pubg tools, windows download" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Vnhax Downloads - Premium Gaming Tools & Drivers" />
        <meta 
          property="og:description" 
          content="Get free downloads of Vnhax gaming tools, drivers, and software. Enhance your gaming experience with our premium tools." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vnhax.com/og-downloads.jpg" />
        <link rel="canonical" href="https://vnhax.com/downloads" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "Vnhax Downloads",
              "description": "Collection of gaming tools, drivers, and software downloads",
              "url": "https://vnhax.com/downloads",
              "numberOfItems": 14,
              "itemListElement": downloadItems.map((item, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                  "@type": "SoftwareApplication",
                  "name": item.title,
                  "description": item.description,
                  "applicationCategory": item.category,
                  "fileSize": item.fileSize,
                  "softwareVersion": item.version,
                  "downloadUrl": item.downloadUrl
                }
              }))
            })
          }}
        />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        
        {/* Background Patterns */}
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>

        <main className="relative z-10 pt-28 sm:pt-32">
          {/* Header Section */}
          <div className="text-center pb-8 sm:pb-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/10 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 border border-black/10 dark:border-white/20 mx-auto"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
              <span className="text-black dark:text-white font-semibold tracking-wide text-sm sm:text-base">
                DRIVERS AND TOOLS
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-black dark:text-white mb-4 sm:mb-6 px-4"
            >
              VNHAX <span className="text-blue-500">DOWNLOADS</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed px-4"
            >
              Download premium gaming tools, drivers, and software. All downloads are free, 
              safe, and optimized for the best gaming performance.
            </motion.p>
          </div>

          {/* Downloads Grid - 2 Column Layout with Flip Cards */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
              
              {/* Left Column - 7 Items */}
              <div className="space-y-6">
                {leftItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative h-32 sm:h-36 [perspective:1000px] group"
                    onClick={() => handleCardFlip(item.id)}
                  >
                    <div className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${
                      flippedCards.has(item.id) ? '[transform:rotateY(180deg)]' : ''
                    }`}>
                      {/* Front of Card */}
                      <div className="absolute inset-0 w-full h-full bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6 flex items-center [backface-visibility:hidden] cursor-pointer group-hover:border-blue-500 dark:group-hover:border-blue-500 transition-all duration-300">
                        <div className="flex items-center gap-4 w-full">
                          <div className="text-4xl sm:text-5xl flex-shrink-0">{item.icon}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-1 truncate">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                              {item.fileSize}
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-lg text-xs font-medium">
                              {item.category}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Back of Card - Download Side */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        <div className="text-white text-center">
                          <div className="text-3xl mb-2">{item.icon}</div>
                          <h3 className="text-lg sm:text-xl font-bold mb-2 line-clamp-1">
                            {item.title}
                          </h3>
                          <div className="text-white/80 text-sm mb-4">
                            Version: {item.version}
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => handleDownload(item, e)}
                            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg flex items-center gap-2 mx-auto"
                          >
                            {item.external ? <ExternalLink size={18} /> : <Download size={18} />}
                            {item.external ? 'Download' : 'Download Now'}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right Column - 7 Items */}
              <div className="space-y-6">
                {rightItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative h-32 sm:h-36 [perspective:1000px] group"
                    onClick={() => handleCardFlip(item.id)}
                  >
                    <div className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${
                      flippedCards.has(item.id) ? '[transform:rotateY(180deg)]' : ''
                    }`}>
                      {/* Front of Card */}
                      <div className="absolute inset-0 w-full h-full bg-white dark:bg-black/50 backdrop-blur-sm rounded-2xl border-2 border-gray-200 dark:border-gray-800 p-6 flex items-center [backface-visibility:hidden] cursor-pointer group-hover:border-blue-500 dark:group-hover:border-blue-500 transition-all duration-300">
                        <div className="flex items-center gap-4 w-full">
                          <div className="text-4xl sm:text-5xl flex-shrink-0">{item.icon}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-1 truncate">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base line-clamp-2">
                              {item.description}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                              {item.fileSize}
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-lg text-xs font-medium">
                              {item.category}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Back of Card - Download Side */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        <div className="text-white text-center">
                          <div className="text-3xl mb-2">{item.icon}</div>
                          <h3 className="text-lg sm:text-xl font-bold mb-2 line-clamp-1">
                            {item.title}
                          </h3>
                          <div className="text-white/80 text-sm mb-4">
                            Version: {item.version}
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => handleDownload(item, e)}
                            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg flex items-center gap-2 mx-auto"
                          >
                            {item.external ? <ExternalLink size={18} /> : <Download size={18} />}
                            {item.external ? 'Download' : 'Download Now'}
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-16 sm:mt-20 bg-gray-50 dark:bg-white/5 rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
                <div>
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🛡️</span>
                  </div>
                  <h3 className="font-bold text-black dark:text-white mb-2 text-lg">100% Safe</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Virus-free and thoroughly tested
                  </p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="font-bold text-black dark:text-white mb-2 text-lg">Fast Downloads</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    High-speed servers worldwide
                  </p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🆓</span>
                  </div>
                  <h3 className="font-bold text-black dark:text-white mb-2 text-lg">Completely Free</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    No hidden costs or subscriptions
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Ad Space */}
            <div className="mt-8 text-center">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 min-h-[120px] flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Advertisement Space - Optimized for Google AdSense
                </p>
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
        </main>
        <NewsletterSection />
        <Footer />
      </div>
    </>
  )
}

export default DownloadsPage