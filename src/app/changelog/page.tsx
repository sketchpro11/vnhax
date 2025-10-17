
'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Calendar, Download, Zap, Bug, Sparkles, Shield, ArrowUp, Package, Code, Globe } from 'lucide-react'
import { useState, useMemo } from 'react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'
import dynamic from 'next/dynamic'


const DynamicNewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const DynamicFooter = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });


export default function ChangelogPage() {
  const [selectedType, setSelectedType] = useState('all')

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
      icon: Code,
      color: "from-blue-500 to-blue-600",
      downloads: "22.1K",
      status: "stable"
    },
    {
      id: 6,
      version: "v2.3.9",
      title: "Bug Fixes & Performance",
      date: "February 25, 2025",
      type: "fix",
      description: "Addressing user-reported issues and performance optimizations.",
      changes: [
        "Fixed compatibility with latest systems",
        "Resolved UI scaling issues",
        "Optimized memory management",
        "Improved startup time"
      ],
      icon: Bug,
      color: "from-green-500 to-green-600",
      downloads: "11.5K",
      status: "stable"
    },
    {
      id: 7,
      version: "v2.3.5",
      title: "Security Update",
      date: "February 20, 2025",
      type: "security",
      description: "Important security patches and vulnerability fixes.",
      changes: [
        "Patched critical security vulnerability",
        "Enhanced encryption protocols",
        "Improved secure communication",
        "Updated security certificates"
      ],
      icon: Shield,
      color: "from-red-500 to-red-600",
      downloads: "16.8K",
      status: "critical"
    },
    {
      id: 8,
      version: "v2.3.0",
      title: "New Platform Support",
      date: "February 15, 2025",
      type: "feature",
      description: "Extended support for new platforms and enhanced compatibility.",
      changes: [
        "Added support for new operating systems",
        "Enhanced mobile platform compatibility",
        "Improved cross-device synchronization",
        "New cloud integration features"
      ],
      icon: Globe,
      color: "from-blue-500 to-blue-600",
      downloads: "19.4K",
      status: "stable"
    },
    {
      id: 9,
      version: "v2.2.8",
      title: "Performance Optimization",
      date: "February 10, 2025",
      type: "improvement",
      description: "Focus on performance improvements and resource optimization.",
      changes: [
        "Reduced memory footprint by 25%",
        "Improved rendering performance",
        "Optimized network usage",
        "Enhanced battery efficiency"
      ],
      icon: ArrowUp,
      color: "from-orange-500 to-orange-600",
      downloads: "13.2K",
      status: "stable"
    },
    {
      id: 10,
      version: "v2.2.5",
      title: "User Interface Update",
      date: "February 5, 2025",
      type: "improvement",
      description: "Complete redesign of user interface with modern aesthetics.",
      changes: [
        "New modern interface design",
        "Improved navigation system",
        "Enhanced accessibility features",
        "Better mobile responsiveness"
      ],
      icon: Sparkles,
      color: "from-purple-500 to-purple-600",
      downloads: "17.6K",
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

  const filteredUpdates = updates.filter(update => 
    selectedType === 'all' || update.type === selectedType
  )

  const getStatusBadge = (status: string) => {
    const styles: {[key: string]: string} = {
      stable: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300",
      critical: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300",
      beta: "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-300"
    }
    return styles[status] || styles.stable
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

      <div className="min-h-screen bg-white dark:bg-black">
        <HomeHeader />

        <main className="relative pt-24 sm:pt-32">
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
            </div>
          </section>

          {/* Main Content */}
          <section className="pb-16 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              {/* Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 mb-8"
              >
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                        selectedType === type.id
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                      }`}
                    >
                      <type.icon className="w-4 h-4" />
                      <span className="font-medium">{type.name}</span>
                      <span className="bg-black/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-xs">
                        {type.count}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Updates Timeline */}
              <div className="space-y-8">
                {filteredUpdates.map((update, index) => (
                  <motion.div
                    key={update.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    {index < filteredUpdates.length - 1 && (
                      <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0"></div>
                    )}

                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 hover:shadow-lg transition-all duration-300 relative z-10">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${update.color} flex items-center justify-center`}>
                            <update.icon className="w-6 h-6 text-white" />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                  {update.version}
                                </h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(update.status)}`}>
                                  {update.status}
                                </span>
                              </div>
                              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                {update.title}
                              </h4>
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{update.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Download className="w-4 h-4" />
                                <span>{update.downloads}</span>
                              </div>
                            </div>
                          </div>

                          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                            {update.description}
                          </p>

                          <ul className="space-y-2 mb-6">
                            {update.changes.map((change, changeIndex) => (
                              <li key={changeIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
                                <span className="leading-relaxed">{change}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-3">
                            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 flex items-center gap-2">
                              <Download className="w-4 h-4" />
                              Download Update
                            </button>
                            <button className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300">
                              Release Notes
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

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
            </div>
          </section>

          <DynamicNewsletterSection />
          <DynamicFooter />
        </main>
      </div>
    </>
  )
}
