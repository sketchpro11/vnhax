'use client'
import React, { useState } from 'react'
import Head from 'next/head'
import HomeHeader from '../header'
import dynamic from 'next/dynamic'
import { ContactCard } from '@/components/ui/contact-card'
import { Phone, Mail, ArrowRight, Download, ExternalLink, Play } from 'lucide-react'
import AnimatedBeamInput from '@/components/ui/animated-beam-input'
import ShimmerButton from '@/components/ui/shimmer-button'
import { Textarea } from '@/components/ui/textarea'
import { motion } from 'framer-motion'

const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const Footer = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });

const DownloadsPage = () => {
  const downloadItems = [
    // Left Column - 7 Items
    {
      id: 'vnhax-cmd',
      title: 'VNHAX CMD 4.0',
      description: 'If you want to download VNHAX CMD bypass, click here.',
      icon: '⚡',
      downloadUrl: '/downloads/vnhax-cmd.zip',
      fileSize: '85.2 MB',
      version: 'v4.0.1',
      category: 'Bypass'
    },
    {
      id: 'vnhax-imgui',
      title: 'VNHAX IMGUI 4.0',
      description: 'If you want to download VNHAX IMGUI BYPASS, click here.',
      icon: '🎮',
      downloadUrl: '/downloads/vnhax-imgui.zip',
      fileSize: '92.7 MB',
      version: 'v4.0.1',
      category: 'Bypass'
    },
    {
      id: 'setup-bypass',
      title: 'SETUP BYPASS',
      description: 'Watch video how to set up VNHAX Bypass and hack, click here.',
      icon: '📺',
      downloadUrl: 'https://youtube.com/watch?v=setup-bypass',
      fileSize: 'Video Guide',
      version: 'Tutorial',
      category: 'Guide',
      external: true,
      video: true
    },
    {
      id: 'gameloop-32bit',
      title: 'GAMELOOP 32 BIT',
      description: 'Optimized Gameloop emulator for better performance',
      icon: '🎯',
      downloadUrl: '/downloads/gameloop-32bit.exe',
      fileSize: '512.4 MB',
      version: 'v7.1.0',
      category: 'Emulator'
    },
    {
      id: 'ultra-viewer',
      title: 'ULTRA VIEWER V6.6',
      description: 'Advanced remote desktop and viewing tool',
      icon: '👁️',
      downloadUrl: '/downloads/ultra-viewer.exe',
      fileSize: '28.9 MB',
      version: 'v6.6.0',
      category: 'Tools'
    },
    {
      id: 'revo-uninstaller',
      title: 'REVO UNINSTALLER',
      description: 'Complete software uninstallation tool',
      icon: '🧹',
      downloadUrl: '/downloads/revo-uninstaller.exe',
      fileSize: '45.6 MB',
      version: 'v2.4.5',
      category: 'Tools'
    },
    {
      id: 'vnhax-bypass-tools',
      title: 'VNHAX BYPASS TOOLS',
      description: 'Complete bypass toolkit for enhanced security',
      icon: '🛡️',
      downloadUrl: '/downloads/vnhax-bypass-tools.zip',
      fileSize: '156.3 MB',
      version: 'v3.2.1',
      category: 'Security'
    },

    // Right Column - 7 Items
    {
      id: 'vnhax-game-driver',
      title: 'VNHAX GAME DRIVER',
      description: 'Advanced game driver for optimal performance',
      icon: '🚀',
      downloadUrl: '/downloads/vnhax-game-driver.zip',
      fileSize: '78.9 MB',
      version: 'v2.8.3',
      category: 'Drivers'
    },
    {
      id: 'aio-runtime-tools',
      title: 'AIO RUNTIME TOOLS',
      description: 'All-in-one runtime tools collection',
      icon: '🛠️',
      downloadUrl: '/downloads/aio-runtime-tools.exe',
      fileSize: '124.7 MB',
      version: 'v1.9.4',
      category: 'Tools'
    },
    {
      id: 'device-spoofer',
      title: 'DEVICE SPOOFER TOOL',
      description: 'Advanced device fingerprint spoofer',
      icon: '🎭',
      downloadUrl: '/downloads/device-spoofer.zip',
      fileSize: '68.5 MB',
      version: 'v3.1.2',
      category: 'Security'
    },
    {
      id: 'internet-socket-reset',
      title: 'INTERNET SOCKET RESET',
      description: 'Network socket reset and optimization tool',
      icon: '🌐',
      downloadUrl: '/downloads/socket-reset.exe',
      fileSize: '15.8 MB',
      version: 'v1.3.0',
      category: 'Network'
    },
    {
      id: 'pubg-game-versions',
      title: 'PUBG GAME VERSIONS',
      description: 'Latest PUBG game versions with optimizations',
      icon: '📦',
      downloadUrl: '/downloads/pubg-versions.zip',
      fileSize: '2.4 GB',
      version: 'v2.9.5',
      category: 'Games'
    },
    {
      id: 'windows-10',
      title: 'DOWNLOAD WINDOWS 10',
      description: 'Official Windows 10 ISO with gaming optimizations',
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
      description: 'Latest Windows 11 ISO with enhanced features',
      icon: '🪟',
      downloadUrl: 'https://www.microsoft.com/software-download/windows11',
      fileSize: '5.1 GB',
      version: '23H2',
      category: 'OS',
      external: true
    }
  ]

  const leftItems = downloadItems.slice(0, 7)
  const rightItems = downloadItems.slice(7, 14)

  const handleDownload = (item: any, e: React.MouseEvent) => {
    e.preventDefault()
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
        <title>Downloads - Vnhax Tools & Drivers | Premium Gaming Software</title>
        <meta 
          name="description" 
          content="Download Vnhax premium gaming tools, bypass software, drivers, and utilities. Free safe downloads for enhanced gaming performance." 
        />
        <meta 
          name="keywords" 
          content="vnhax download, gaming tools, bypass software, pubg tools, windows download, game drivers, vnhax cmd, vnhax imgui" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Vnhax Downloads - Premium Gaming Tools & Bypass Software" />
        <meta 
          property="og:description" 
          content="Get free downloads of Vnhax gaming tools, bypass software, drivers, and utilities. Enhance your gaming experience with our premium tools." 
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
              "description": "Collection of premium gaming tools, bypass software, and drivers",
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
        
        {/* Clean Background */}
        <div className="absolute inset-0 -z-0 h-full w-full bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-black"></div>

        <main className="relative z-10 pt-28 sm:pt-32">
          {/* Header Section */}
          <div className="text-center pb-12 px-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-blue-50 dark:bg-blue-900/20 backdrop-blur-sm rounded-2xl px-6 py-3 mb-8 border border-blue-200 dark:border-blue-800 mx-auto"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-blue-700 dark:text-blue-300 font-semibold tracking-wide text-base">
                PREMIUM DOWNLOADS
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6"
            >
              VNHAX <span className="text-blue-600 dark:text-blue-400">TOOLS</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
            >
              Download premium gaming tools, bypass software, and drivers. 
              All tools are free, safe, and optimized for maximum performance.
            </motion.p>
          </div>

          {/* Downloads Grid */}
          <div className="max-w-7xl mx-auto px-6 pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Left Column */}
              <div className="space-y-6">
                {leftItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl">
                          {item.icon}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {item.title}
                            </h3>
                            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium px-3 py-1 rounded-full ml-2 whitespace-nowrap">
                              {item.category}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <span className="font-medium">{item.fileSize}</span>
                              <span className="text-gray-300 dark:text-gray-600">•</span>
                              <span>v{item.version}</span>
                            </div>
                            
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={(e) => handleDownload(item, e)}
                              className={`px-6 py-3 rounded-xl font-semibold text-white transition-all flex items-center gap-2 ${
                                item.video 
                                  ? 'bg-green-500 hover:bg-green-600' 
                                  : 'bg-blue-500 hover:bg-blue-600'
                              } shadow-lg`}
                            >
                              {item.video ? (
                                <>
                                  <Play size={18} />
                                  Watch Video
                                </>
                              ) : item.external ? (
                                <>
                                  <ExternalLink size={18} />
                                  Download
                                </>
                              ) : (
                                <>
                                  <Download size={18} />
                                  Download Now
                                </>
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {rightItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl">
                          {item.icon}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {item.title}
                            </h3>
                            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium px-3 py-1 rounded-full ml-2 whitespace-nowrap">
                              {item.category}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <span className="font-medium">{item.fileSize}</span>
                              <span className="text-gray-300 dark:text-gray-600">•</span>
                              <span>v{item.version}</span>
                            </div>
                            
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={(e) => handleDownload(item, e)}
                              className={`px-6 py-3 rounded-xl font-semibold text-white transition-all flex items-center gap-2 ${
                                item.video 
                                  ? 'bg-green-500 hover:bg-green-600' 
                                  : 'bg-blue-500 hover:bg-blue-600'
                              } shadow-lg`}
                            >
                              {item.video ? (
                                <>
                                  <Play size={18} />
                                  Watch Video
                                </>
                              ) : item.external ? (
                                <>
                                  <ExternalLink size={18} />
                                  Download
                                </>
                              ) : (
                                <>
                                  <Download size={18} />
                                  Download Now
                                </>
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Trust Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 sm:p-12"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Why Choose VNHAX Tools?
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Premium quality tools trusted by thousands of gamers worldwide
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">🛡️</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">100% Safe & Secure</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    All tools are thoroughly tested and completely virus-free
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">High Performance</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Optimized for maximum gaming performance and FPS
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-purple-100 dark:bg-purple-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">🆓</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Completely Free</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    No hidden costs, subscriptions, or premium tiers
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Ad Space */}
            <div className="mt-12 text-center">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 min-h-[120px] flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Advertisement Space - Optimized for Google AdSense
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-20">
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