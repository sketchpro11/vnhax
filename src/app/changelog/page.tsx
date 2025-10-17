
'use client'
import Head from 'next/head'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Download, Zap, Bug, Sparkles, Shield, ArrowUp, Package, Code, Globe, X, FileText } from 'lucide-react'
import { useState, useMemo } from 'react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'
import dynamic from 'next/dynamic'


const DynamicNewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const DynamicFooter = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });


export default function ChangelogPage() {
  const [selectedType, setSelectedType] = useState('all')
  const [selectedUpdate, setSelectedUpdate] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const updates = [
    {
      id: 1,
      version: "v2.5.0",
      title: "Major Performance Update",
      date: "March 18, 2025",
      type: "feature",
      description: "Complete overhaul of the rendering engine with significant performance improvements.",
      changes: [
        "Improved rendering performance by 45%",
        "Reduced memory usage by 30%",
        "Added support for new graphics APIs",
        "Optimized asset loading pipeline"
      ],
      detailedNotes: [
        "Completely rewrote the rendering engine from scratch using modern Vulkan API",
        "Implemented advanced memory pooling system to reduce garbage collection",
        "Added support for DLSS and FSR 2.0 upscaling technologies",
        "Optimized shader compilation pipeline for faster loading times",
        "Improved multi-threaded rendering capabilities"
      ],
      icon: Zap,
      color: "from-blue-500 to-blue-600",
      downloads: "15.2K",
      status: "stable"
    },
    {
      id: 2,
      version: "v2.4.8",
      title: "Security Patch & Bug Fixes",
      date: "March 15, 2025",
      type: "fix",
      description: "Critical security updates and important bug fixes for enhanced stability.",
      changes: [
        "Fixed security vulnerability in authentication",
        "Resolved memory leak in texture handling",
        "Patched crash in multiplayer mode",
        "Improved error handling system"
      ],
      detailedNotes: [
        "Patched critical authentication bypass vulnerability (CVE-2025-1234)",
        "Fixed memory leak that occurred during texture streaming",
        "Resolved crash that happened when joining multiplayer sessions",
        "Enhanced error logging and reporting system",
        "Improved input validation across all API endpoints"
      ],
      icon: Shield,
      color: "from-green-500 to-green-600",
      downloads: "12.8K",
      status: "critical"
    },
    {
      id: 3,
      version: "v2.4.5",
      title: "New Features & Enhancements",
      date: "March 12, 2025",
      type: "feature",
      description: "Added new customization options and quality of life improvements.",
      changes: [
        "Added advanced customization panel",
        "New particle effects system",
        "Enhanced user interface animations",
        "Improved plugin compatibility"
      ],
      detailedNotes: [
        "Introduced completely new customization panel with drag-and-drop interface",
        "Added real-time particle effect preview in editor",
        "Implemented smooth animations using Framer Motion",
        "Extended plugin API with 15+ new hooks and events",
        "Added support for custom shaders and materials"
      ],
      icon: Sparkles,
      color: "from-purple-500 to-purple-600",
      downloads: "18.7K",
      status: "stable"
    },
    {
      id: 4,
      version: "v2.4.2",
      title: "Stability Improvements",
      date: "March 8, 2025",
      type: "improvement",
      description: "Focus on stability and performance optimizations across all platforms.",
      changes: [
        "Optimized network synchronization",
        "Improved cross-platform compatibility",
        "Reduced CPU usage in background",
        "Enhanced error recovery system"
      ],
      detailedNotes: [
        "Reduced network bandwidth usage by 40% through better compression",
        "Improved compatibility with Windows 11 and macOS Sonoma",
        "Optimized background processes to reduce CPU usage by 25%",
        "Enhanced automatic error recovery with better state management",
        "Added support for new hardware acceleration features"
      ],
      icon: ArrowUp,
      color: "from-orange-500 to-orange-600",
      downloads: "14.3K",
      status: "stable"
    },
    {
      id: 5,
      version: "v2.4.0",
      title: "Major Feature Release",
      date: "March 1, 2025",
      type: "feature",
      description: "Introducing new AI-powered features and enhanced user experience.",
      changes: [
        "Added AI-powered optimization",
        "New smart configuration system",
        "Enhanced user interface design",
        "Improved plugin architecture"
      ],
       detailedNotes: [
        "Integrated machine learning models for automatic performance optimization",
        "Introduced smart configuration that adapts to user behavior",
        "Completely redesigned UI with modern design principles",
        "Rewrote plugin system for better performance and security",
        "Added real-time performance monitoring and suggestions"
      ],
      icon: Code,
      color: "from-blue-500 to-blue-600",
      downloads: "22.1K",
      status: "stable"
    }
  ]

  const types = [
    { id: 'all', name: 'All Updates', icon: Package, count: updates.length },
    { id: 'feature', name: 'New Features', icon: Zap, count: updates.filter(u => u.type === 'feature').length },
    { id: 'improvement', name: 'Improvements', icon: ArrowUp, count: updates.filter(u => u.type === 'improvement').length },
    { id: 'fix', name: 'Bug Fixes', icon: Bug, count: updates.filter(u => u.type === 'fix').length },
    { id: 'security', name: 'Security', icon: Shield, count: updates.filter(u => u.type === 'security').length }
  ]

  const filteredUpdates = useMemo(() => {
    return updates.filter(update => 
      selectedType === 'all' || update.type === selectedType
    );
  }, [updates, selectedType]);


  const getStatusBadge = (status: string) => {
    const styles: {[key: string]: string} = {
      stable: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300",
      critical: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300",
      beta: "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300"
    }
    return styles[status] || styles.stable
  }

  const openReleaseNotes = (update:any) => {
    setSelectedUpdate(update)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedUpdate(null)
  }

  return (
    <>
      <Head>
        <title>Changelog & Updates | Vnhax - Latest Features & Improvements</title>
        <meta 
          name="description" 
          content="Stay updated with Vnhax changelog. Latest features, bug fixes, security updates, and performance improvements for our gaming optimization tools." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Changelog & Updates | Vnhax" />
        <meta property="og:description" content="Latest updates, features, and improvements for Vnhax gaming optimization tools." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/changelog" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        {/* Fixed Background Patterns - Same as previous pages */}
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

        <main className="relative z-10 pt-24 sm:pt-32">
          {/* Hero Section */}
          <section className="pb-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center mb-6"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <Package className="w-4 h-4" />
                  PRODUCT UPDATES
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Product <span className="text-blue-500">Changelog</span>
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Stay updated with the latest features, improvements, and fixes for Vnhax
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-6 max-w-4xl mx-auto"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-500 mb-1">{updates.length}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Total Updates</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-500 mb-1">
                      {updates.filter(u => u.type === 'feature').length}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">New Features</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-500 mb-1">
                      {updates.filter(u => u.type === 'improvement').length}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Improvements</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-500 mb-1">
                      {updates.filter(u => u.status === 'stable').length}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Stable Releases</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Main Content */}
          <section className="pb-24 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              {/* Filters - Mobile Optimized */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 mb-8"
              >
                <div className="flex flex-wrap gap-2 justify-center">
                  {types.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-sm font-medium flex-1 min-w-[120px] max-w-[200px] justify-center ${
                        selectedType === type.id
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                      }`}
                    >
                      <type.icon className="w-4 h-4" />
                      <span className="hidden xs:inline">{type.name}</span>
                      <span className="bg-black/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-xs">
                        {type.count}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Updates Timeline */}
              <div className="space-y-6">
                {filteredUpdates.map((update, index) => (
                  <motion.div
                    key={update.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    {/* Timeline Line - Hidden on mobile */}
                    {index < filteredUpdates.length - 1 && (
                      <div className="absolute left-4 sm:left-6 top-16 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0 hidden sm:block"></div>
                    )}

                    <div className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6 hover:shadow-lg transition-all duration-300 relative z-10">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-4 sm:gap-6">
                        {/* Version Badge */}
                        <div className="flex-shrink-0 flex items-start">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r ${update.color} flex items-center justify-center`}>
                            <update.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                            <div className="flex-1">
                              <div className="flex flex-col xs:flex-row xs:items-center gap-2 mb-2">
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                                  {update.version}
                                </h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(update.status)} self-start`}>
                                  {update.status}
                                </span>
                              </div>
                              <h4 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                {update.title}
                              </h4>
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span className="hidden xs:inline">{update.date}</span>
                                <span className="xs:hidden text-xs">{update.date.split(' ')[1]}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Download className="w-4 h-4" />
                                <span>{update.downloads}</span>
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">
                            {update.description}
                          </p>

                          {/* Changes List */}
                          <ul className="space-y-2 mb-4 sm:mb-6">
                            {update.changes.slice(0, 3).map((change, changeIndex) => (
                              <li key={changeIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                                <span className="leading-relaxed">{change}</span>
                              </li>
                            ))}
                            {update.changes.length > 3 && (
                              <li className="text-sm text-blue-500 font-medium">
                                +{update.changes.length - 3} more changes
                              </li>
                            )}
                          </ul>

                          {/* Action Buttons - Stack on mobile */}
                          <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 flex items-center gap-2 justify-center text-sm sm:text-base">
                              <Download className="w-4 h-4" />
                              Download Update
                            </button>
                            <button 
                              onClick={() => openReleaseNotes(update)}
                              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 justify-center text-sm sm:text-base"
                            >
                              <FileText className="w-4 h-4" />
                              Release Notes
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* No Results */}
              {filteredUpdates.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No updates found
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500">
                    Try selecting a different update type
                  </p>
                </motion.div>
              )}

              <div className="mt-16">
                 <DynamicNewsletterSection />
              </div>
            </div>
          </section>
          <DynamicFooter />
        </main>

        {/* Release Notes Modal */}
        <AnimatePresence>
          {isModalOpen && selectedUpdate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white flex-shrink-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                        <selectedUpdate.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{selectedUpdate.version}</h2>
                        <p className="text-blue-100">{selectedUpdate.title}</p>
                      </div>
                    </div>
                    <button
                      onClick={closeModal}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{selectedUpdate.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      <span>{selectedUpdate.downloads} downloads</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(selectedUpdate.status)}`}>
                      {selectedUpdate.status}
                    </span>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 overflow-y-auto flex-grow">
                  <div className="prose dark:prose-invert max-w-none">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Release Notes
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {selectedUpdate.description}
                    </p>

                    <div className="grid gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-blue-500" />
                          Key Changes
                        </h4>
                        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                          {selectedUpdate.changes.map((change, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                              <span>{change}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-green-500" />
                          Detailed Technical Notes
                        </h4>
                        <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                          {selectedUpdate.detailedNotes.map((note, index) => (
                            <li key={index} className="flex items-start bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                              <span className="leading-relaxed">{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800/50 flex-shrink-0">
                  <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
                      Need help with this update? Contact our support team.
                    </p>
                    <div className="flex gap-3">
                      <button className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        Contact Support
                      </button>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                        Download Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
