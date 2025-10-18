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
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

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

  const handleCardHover = (itemId: string, isHovering: boolean) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (isHovering) {
        newSet.add(itemId);
      } else {
        newSet.delete(itemId);
      }
      return newSet;
    });
  };

  return (
    <>
      <Head>
        <title>Drivers and Tools - Vnhax | Premium Gaming Software</title>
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

      <div className="min-h-screen bg-black relative overflow-hidden">
        <HomeHeader />
        
        {/* Black Background with subtle gradient */}
        <div className="absolute inset-0 -z-0 h-full w-full bg-gradient-to-b from-black via-gray-900 to-black"></div>

        <main className="relative z-10 pt-20 sm:pt-24 pb-16">
          {/* Header Section - Matching the image exactly */}
          <div className="text-center pb-8 px-4">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            >
              DRIVERS AND TOOLS
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-gray-300"
            >
              Winrar Files Password: 1 2 3
            </motion.p>
          </div>

          {/* Downloads Grid - Two columns matching the image */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              
              {/* Left Column */}
              <div className="space-y-4 sm:space-y-5">
                {leftItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative h-16 sm:h-20"
                    style={{ perspective: "1000px" }}
                    onMouseEnter={() => handleCardHover(item.id, true)}
                    onMouseLeave={() => handleCardHover(item.id, false)}
                  >
                    <motion.div
                      className="absolute inset-0 w-full h-full transition-all duration-500"
                      style={{ 
                        transformStyle: "preserve-3d",
                        transform: flippedCards.has(item.id) ? "rotateY(180deg)" : "rotateY(0deg)"
                      }}
                    >
                      {/* Front of card - Purple button */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg sm:rounded-xl flex items-center justify-center px-4 cursor-pointer shadow-lg"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <h3 className="text-white font-bold text-sm sm:text-base md:text-lg text-center">{item.title}</h3>
                      </div>
                      
                      {/* Back of card - Download button */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-700 to-purple-800 rounded-lg sm:rounded-xl flex items-center justify-center px-4 shadow-lg"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                      >
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => handleDownload(item, e)}
                          className="bg-white text-purple-800 font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg flex items-center gap-2 text-sm sm:text-base"
                        >
                          {item.video ? (
                            <>
                              <Play size={16} />
                              Watch
                            </>
                          ) : item.external ? (
                            <>
                              <ExternalLink size={16} />
                              Download
                            </>
                          ) : (
                            <>
                              <Download size={16} />
                              Download
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-4 sm:space-y-5">
                {rightItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative h-16 sm:h-20"
                    style={{ perspective: "1000px" }}
                    onMouseEnter={() => handleCardHover(item.id, true)}
                    onMouseLeave={() => handleCardHover(item.id, false)}
                  >
                    <motion.div
                      className="absolute inset-0 w-full h-full transition-all duration-500"
                      style={{ 
                        transformStyle: "preserve-3d",
                        transform: flippedCards.has(item.id) ? "rotateY(180deg)" : "rotateY(0deg)"
                      }}
                    >
                      {/* Front of card - Purple button */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg sm:rounded-xl flex items-center justify-center px-4 cursor-pointer shadow-lg"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <h3 className="text-white font-bold text-sm sm:text-base md:text-lg text-center">{item.title}</h3>
                      </div>
                      
                      {/* Back of card - Download button */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-700 to-purple-800 rounded-lg sm:rounded-xl flex items-center justify-center px-4 shadow-lg"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                      >
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => handleDownload(item, e)}
                          className="bg-white text-purple-800 font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg flex items-center gap-2 text-sm sm:text-base"
                        >
                          {item.video ? (
                            <>
                              <Play size={16} />
                              Watch
                            </>
                          ) : item.external ? (
                            <>
                              <ExternalLink size={16} />
                              Download
                            </>
                          ) : (
                            <>
                              <Download size={16} />
                              Download
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* VN Logo - Bottom right corner */}
            <div className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center shadow-lg z-20">
              <span className="text-white font-bold text-xl">VN</span>
            </div>
          </div>

          {/* Contact Section - Simplified for mobile */}
          <div className="mt-16 px-4 sm:px-6 lg:px-8">
            <ContactCard
              className="max-w-4xl mx-auto"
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AnimatedBeamInput placeholder="First Name" />
                      <AnimatedBeamInput placeholder="Last Name" />
                  </div>
                  <AnimatedBeamInput type="email" placeholder="Email Address" />
                  <AnimatedBeamInput placeholder="Subject" />
                  <Textarea placeholder="Your Message" rows={4} className="bg-gray-900 border-gray-700 text-white placeholder-gray-400"/>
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