'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Star, Download, Clock, Calendar, Shield, Zap, Users, Award, TrendingUp, BookOpen, Video, Code, Palette, ShoppingCart, Globe, DollarSign } from 'lucide-react'
import { useState, useMemo } from 'react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'
import dynamic from 'next/dynamic'


const DynamicNewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });
const DynamicFooter = dynamic(() => import('@/components/ui/footer-section').then(mod => mod.Footer), { loading: () => null });


const CourseCard = ({ course, index }: { course: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      {/* Course Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
          <course.icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-1">
            <Calendar className="w-4 h-4" />
            <span>{course.releaseDate}</span>
          </div>
          <div className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-semibold">
            <Clock className="w-3 h-3" />
            FREE
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight">
          {course.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {course.features.slice(0, 3).map((feature:any, featureIndex:number) => (
            <li key={featureIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-1.5 flex-shrink-0"></div>
              <span className="leading-relaxed">{feature}</span>
            </li>
          ))}
          {course.features.length > 3 && (
            <li className="text-sm text-blue-500 font-medium">
              +{course.features.length - 3} more features
            </li>
          )}
        </ul>
      </div>

      {/* Download Button */}
      <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group mt-auto">
        <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
        Download For Free
      </button>
    </motion.div>
  )
}

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "Premiere Pro & After Effects Productivity Mastery",
      releaseDate: "March 12, 2025",
      description: "Master Motion Graphics, Video Editing & Adobe Premiere Pro & After Effects.",
      features: [
        "Save time with project templates",
        "Learn real-world editing workflows",
        "Boost productivity with cloud storage",
        "Create & use motion graphics templates"
      ],
      category: "video-editing",
      icon: Video,
    },
    {
      id: 2,
      title: "AI Coding Projects: Build Next.js & React Using AI",
      releaseDate: "March 7, 2025",
      description: "Accelerate web development using AI tools like Cursor and Windself.",
      features: [
        "Build Next.js & React projects with AI",
        "Use AI tools for faster coding",
        "Optimize debugging & efficiency",
        "Develop AI-assisted web apps"
      ],
      category: "programming",
      icon: Code,
    },
    {
      id: 3,
      title: "TikTok Ads for Beginners: Paid Promotions Guide",
      releaseDate: "March 12, 2025",
      description: "Learn to create, optimize, and manage TikTok ads for maximum ROI.",
      features: [
        "Understand TikTok Ads & key features",
        "Create engaging, high-performing videos",
        "Optimize targeting, budget, and ad performance"
      ],
      category: "marketing",
      icon: TrendingUp,
    },
    {
      id: 4,
      title: "Mastering Deepseek: Prompt Engineering with AI (150 Prompts)",
      releaseDate: "March 16, 2025",
      description: "Master Deepseek AI with 150+ business, coding, and automation prompts.",
      features: [
        "Learn Deepseek fundamentals & prompt precision",
        "Access 150+ ready-to-use AI prompts",
        "Compare Deepseek with ChatGPT & others"
      ],
      category: "ai",
      icon: Zap,
    },
    {
      id: 5,
      title: "Graphic Design Masterclass – Adobe Illustrator & Photoshop",
      releaseDate: "February 28, 2025",
      description: "Master essential tools for creating stunning designs and branding.",
      features: [
        "Learn Illustrator & Photoshop tools",
        "Create professional vector art & typography",
        "Enhance images with retouching & blending"
      ],
      category: "design",
      icon: Palette,
    },
    {
      id: 6,
      title: "Web Development Mastery: 10+ HTML, CSS & JS Projects",
      releaseDate: "March 10, 2025",
      description: "Build real-world web projects and master front-end development.",
      features: [
        "Learn HTML structure & CSS styling",
        "Master JavaScript for interactivity",
        "Build 10+ complete web projects"
      ],
      category: "programming",
      icon: Globe,
    },
    {
      id: 7,
      title: "HTML & CSS for Absolute Beginners",
      releaseDate: "March 10, 2025",
      description: "Start your web design journey from scratch!",
      features: [
        "Learn HTML for structure",
        "Master CSS for styling",
        "Build your first website step-by-step"
      ],
      category: "programming",
      icon: BookOpen,
    },
    {
      id: 8,
      title: "JavaScript Course – From Basic to Advanced",
      releaseDate: "June 25, 2024",
      description: "Master JavaScript in just 5 hours with practical projects.",
      features: [
        "Learn JS fundamentals & advanced concepts",
        "Work with APIs & async programming",
        "Build real-world applications"
      ],
      category: "programming",
      icon: Code,
    },
    {
      id: 9,
      title: "Modern Web Animations: Beginner to Advanced",
      releaseDate: "May 14, 2024",
      description: "Learn cutting-edge animation techniques with hands-on practice.",
      features: [
        "CSS & JS Animations",
        "Scroll-driven animations",
        "View Transitions API"
      ],
      category: "programming",
      icon: Zap,
    },
    {
      id: 10,
      title: "Presentations Using Gen AI – Beginner to Advanced",
      releaseDate: "March 11, 2025",
      description: "Create stunning, AI-powered presentations with ChatGPT & image tools.",
      features: [
        "Generate visuals & text using AI",
        "Integrate AI with PowerPoint",
        "Automate content creation"
      ],
      category: "ai",
      icon: Video,
    },
    {
      id: 11,
      title: "Making Money with AI – Turn AI into Profits 2025",
      releaseDate: "May 27, 2023",
      description: "Learn how to monetize AI tools and build profitable products.",
      features: [
        "Identify AI business opportunities",
        "Develop & deploy AI products",
        "Monetize via subscriptions & usage models"
      ],
      category: "business",
      icon: DollarSign,
    },
    {
      id: 12,
      title: "Online Business: 25+ Ways to Earn Passive Income",
      releaseDate: "September 1, 2024",
      description: "Build long-term income streams with proven methods.",
      features: [
        "Explore 25+ passive income ideas",
        "Master affiliate marketing & e-commerce",
        "Scale income streams for growth"
      ],
      category: "business",
      icon: TrendingUp,
    },
    {
      id: 13,
      title: "Shopify Store Mastering – Ultimate Guide",
      releaseDate: "August 27, 2024",
      description: "Create & customize your own Shopify store for success.",
      features: [
        "Build a professional Shopify store",
        "Learn theme customization",
        "Launch projects quickly without extra tools"
      ],
      category: "ecommerce",
      icon: ShoppingCart,
    },
    {
      id: 14,
      title: "Complete Shopify Dropshipping Course for Beginners",
      releaseDate: "October 10, 2024",
      description: "Start a dropshipping business from scratch with top tools.",
      features: [
        "Build & design Shopify store",
        "Find winning products",
        "Learn Facebook Ads & shipping setup"
      ],
      category: "ecommerce",
      icon: ShoppingCart,
    },
    {
      id: 15,
      title: "WordPress No-Code Mastery with Advanced SEO",
      releaseDate: "March 6, 2025",
      description: "Build professional WordPress sites without coding & master SEO.",
      features: [
        "Design with Elementor",
        "Optimize SEO with Yoast & Analytics",
        "Integrate WooCommerce & LMS"
      ],
      category: "web-design",
      icon: Globe,
    }
  ]

  const categories = [
    { id: 'all', name: 'All Courses', icon: BookOpen, count: courses.length },
    { id: 'programming', name: 'Programming', icon: Code, count: courses.filter(c => c.category === 'programming').length },
    { id: 'design', name: 'Design', icon: Palette, count: courses.filter(c => c.category === 'design').length },
    { id: 'video-editing', name: 'Video Editing', icon: Video, count: courses.filter(c => c.category === 'video-editing').length },
    { id: 'ai', name: 'AI & ML', icon: Zap, count: courses.filter(c => c.category === 'ai').length },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp, count: courses.filter(c => c.category === 'marketing').length },
    { id: 'business', name: 'Business', icon: DollarSign, count: courses.filter(c => c.category === 'business').length },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart, count: courses.filter(c => c.category === 'ecommerce').length },
    { id: 'web-design', name: 'Web Design', icon: Globe, count: courses.filter(c => c.category === 'web-design').length }
  ]

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [courses, selectedCategory, searchTerm])

  return (
    <>
      <Head>
        <title>Premium Courses - Free Limited Time Offer | Vnhax</title>
        <meta 
          name="description" 
          content="Get premium paid courses absolutely FREE! Master programming, design, AI, marketing, and more with Vnhax's limited-time offer." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Free Premium Courses - Limited Time Offer | Vnhax" />
        <meta property="og:description" content="Don't miss this exclusive offer! Get paid courses for free in programming, design, AI, marketing, and more." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://vnhax.com/courses" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black">
        <HomeHeader />
        {/* Background Patterns */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-transparent dark:from-[#050505]"></div>
        </div>

        <main className="relative pt-24 sm:pt-32">
          {/* Hero Section */}
          <section className="pb-8 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              {/* Limited Time Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center mb-6"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <Zap className="w-4 h-4" />
                  LIMITED TIME OFFER
                </div>
              </motion.div>
              

              {/* Main Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Get Paid Courses <span className="text-blue-500">Absolutely FREE!</span>
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Don't miss this exclusive limited-time offer — get our premium paid courses absolutely FREE!
                </p>
              </motion.div>

              {/* Rating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 max-w-4xl mx-auto mb-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                  {/* Rating */}
                  <div className="text-center">
                    <div className="flex justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-blue-500 text-blue-500" />
                      ))}
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">5.0 / 5</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Overall Rating</div>
                  </div>

                  {/* Reviews */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Users className="w-5 h-5 text-blue-500" />
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">2,367+</div>
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Reviews</div>
                  </div>

                  {/* Testimonial */}
                  <div className="text-center md:text-left">
                    <div className="text-gray-600 dark:text-gray-300 text-sm italic mb-2">
                      "This is one of the best platforms where anyone can learn from any field."
                    </div>
                    <div className="text-gray-900 dark:text-white font-semibold text-sm">— Ahmed Al-Rashid, Designer</div>
                  </div>
                </div>
              </motion.div>

              {/* Platforms */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-gray-500 dark:text-gray-400 text-sm"
              >
                By VN Developers • Available on VNHAX & PUBGSTUFF
              </motion.div>
            </div>
          </section>

          {/* Main Content */}
          <section className="pb-16 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              {/* Password Notice */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-xl p-4 mb-8 text-center"
              >
                <div className="flex items-center justify-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="text-blue-700 dark:text-blue-300 font-medium text-sm">
                    Note: All course ZIP files are password protected — Password: <code className="bg-blue-200 dark:bg-blue-500/20 px-2 py-1 rounded font-mono">123</code>
                  </span>
                </div>
              </motion.div>

              {/* Section Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  Master Classes & Full Courses
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                  Explore our comprehensive collection of premium courses now available for free
                </p>
              </motion.div>

              {/* Filters */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 mb-8"
              >
                {/* Search */}
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-sm font-medium ${
                        selectedCategory === category.id
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.name}
                      <span className="bg-black/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-xs">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Courses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <CourseCard key={course.id} course={course} index={index} />
                ))}
              </div>

              {/* No Results */}
              {filteredCourses.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No courses found
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500">
                    Try adjusting your search or filter criteria
                  </p>
                </motion.div>
              )}

              {/* Final CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 text-center"
              >
                <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-8 text-white">
                  <Award className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4">Don't Miss This Opportunity!</h3>
                  <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                    These premium courses are available for free for a limited time only. 
                    Start learning today and upgrade your skills!
                  </p>
                  <div className="flex items-center justify-center gap-6 text-sm text-blue-200">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>2,367+ Students Enrolled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span>5.0 Rating</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
          <DynamicNewsletterSection />
          <DynamicFooter />
        </main>
      </div>
    </>
  )
}
