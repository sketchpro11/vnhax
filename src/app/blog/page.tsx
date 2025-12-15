
'use client'
import Head from 'next/head'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Search, Calendar, User, Tag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const getPlaceholderImage = (id: string) => {
  return PlaceHolderImages.find(p => p.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/800/600`
}

const blogPosts = [
  {
    id: 1,
    title: "Mastering the VNHAX Engine: A Deep Dive into Game Optimization",
    description: "Unlock the full potential of your gaming rig. We explore advanced techniques and hidden settings in the latest VNHAX engine to give you a competitive edge.",
    author: "Alex Mercer",
    authorAvatar: "https://i.pravatar.cc/150?img=1",
    date: "March 18, 2025",
    category: "Game Optimization",
    image: getPlaceholderImage('blog-1'),
    imageHint: "gaming code",
    featured: true,
  },
  {
    id: 2,
    title: "The Ultimate Guide to Android Non-Rooted Tools",
    description: "No root? No problem. Discover how to safely enhance your Android gaming experience with our suite of non-rooted tools, ensuring security without compromising performance.",
    author: "Jane Doe",
    authorAvatar: "https://i.pravatar.cc/150?img=2",
    date: "March 15, 2025",
    category: "Android Tools",
    image: getPlaceholderImage('blog-2'),
    imageHint: "android robot",
  },
  {
    id: 3,
    title: "iOS Jailbreak vs. Non-Jailbreak: Which is Right for You?",
    description: "We break down the pros and cons of jailbreaking your iOS device for gaming enhancements. Make an informed decision with our comprehensive guide.",
    author: "John Smith",
    authorAvatar: "https://i.pravatar.cc/150?img=3",
    date: "March 12, 2025",
    category: "iOS Gaming",
    image: getPlaceholderImage('blog-3'),
    imageHint: "iphone security",
  },
  {
    id: 4,
    title: "New in VNHAX 4.1: What to Expect from the Latest Update",
    description: "Our latest update is packed with new features, performance improvements, and security patches. Here's everything you need to know about VNHAX 4.1.",
    author: "Emily White",
    authorAvatar: "https://i.pravatar.cc/150?img=4",
    date: "March 10, 2025",
    category: "Product Updates",
    image: getPlaceholderImage('blog-4'),
    imageHint: "software update",
  },
  {
    id: 5,
    title: "Community Spotlight: Top Setups from VNHAX Users",
    description: "Get inspired by the incredible gaming setups of our community members. We feature the best builds, showcasing creativity and performance.",
    author: "Michael Brown",
    authorAvatar: "https://i.pravatar.cc/150?img=5",
    date: "March 8, 2025",
    category: "Community",
    image: getPlaceholderImage('blog-5'),
    imageHint: "gaming community",
  },
    {
    id: 6,
    title: "Securing Your Digital Identity with HWID Spoofer",
    description: "Learn how our HWID Spoofer can protect your privacy and help you test your applications securely. A must-read for developers and privacy advocates.",
    author: "Chris Green",
    authorAvatar: "https://i.pravatar.cc/150?img=6",
    date: "March 5, 2025",
    category: "Security",
    image: getPlaceholderImage('blog-6'),
    imageHint: "digital security",
  },
]

const featuredPost = blogPosts.find(p => p.featured)
const recentPosts = blogPosts.filter(p => !p.featured)

export default function BlogPage() {
  return (
    <>
      <Head>
        <title>Blog | Vnhax - Game Optimization, News, and Updates</title>
        <meta name="description" content="Stay updated with the latest news, guides, and updates from the Vnhax team. Explore articles on game optimization, security, and community spotlights." />
        <meta property="og:title" content="Blog | Vnhax" />
        <meta property="og:description" content="The official blog for Vnhax. Get insights, tips, and news on gaming performance and security." />
        <link rel="canonical" href="https://vnhax.com/blog" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        
        {/* Background Patterns */}
        <div className="fixed inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>

        <main className="relative z-10 pt-24 sm:pt-32">
          {/* Hero Section */}
          <section className="pb-12 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center mb-6"
              >
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <User className="w-4 h-4" />
                  OUR BLOG
                </div>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
              >
                Insights & Updates from <span className="text-blue-500">VNHAX</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              >
                Your source for the latest news, guides, and technical deep dives on game optimization and security.
              </motion.p>
            </div>
          </section>

          {/* Main Content */}
          <section className="pb-24 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              {/* Featured Post */}
              {featuredPost && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-12 group"
                >
                  <div className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 lg:p-6 hover:shadow-lg transition-all duration-300">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      <div className="overflow-hidden rounded-xl">
                        <Image 
                          src={featuredPost.image}
                          alt={featuredPost.title}
                          width={800}
                          height={600}
                          data-ai-hint={featuredPost.imageHint}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-blue-500" />
                            <span>{featuredPost.category}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{featuredPost.date}</span>
                          </div>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                          {featuredPost.title}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                          {featuredPost.description}
                        </p>
                        <div className="flex justify-between items-center">
                           <div className="flex items-center gap-3">
                             <Image src={featuredPost.authorAvatar} alt={featuredPost.author} width={40} height={40} className="rounded-full" />
                             <div>
                               <p className="font-semibold text-gray-800 dark:text-gray-200">{featuredPost.author}</p>
                               <p className="text-sm text-gray-500 dark:text-gray-400">Staff Writer</p>
                             </div>
                           </div>
                           <Link href={`/blog/${featuredPost.id}`}>
                             <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2">
                               Read More <ArrowRight className="w-4 h-4" />
                             </button>
                           </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Recent Posts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recentPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <Link href={`/blog/${post.id}`} className="block group">
                      <div className="bg-white dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 p-4 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                        <div className="overflow-hidden rounded-xl mb-4">
                           <Image 
                            src={post.image}
                            alt={post.title}
                            width={800}
                            height={600}
                            data-ai-hint={post.imageHint}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                            <Tag className="w-3 h-3 text-blue-500" />
                            <span>{post.category}</span>
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                            {post.description}
                          </p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Image src={post.authorAvatar} alt={post.author} width={32} height={32} className="rounded-full" />
                            <div>
                               <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{post.author}</p>
                               <p className="text-xs text-gray-500 dark:text-gray-400">{post.date}</p>
                            </div>
                          </div>
                           <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              
              {/* Pagination */}
              <div className="mt-12 flex justify-center">
                  <div className="flex items-center gap-2">
                      <button className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300" disabled>Previous</button>
                      <button className="px-4 py-2 rounded-lg border bg-blue-500 text-white">1</button>
                      <button className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">2</button>
                      <button className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">Next</button>
                  </div>
              </div>
            </div>
          </section>

          <NewsletterSection />
          <Footer />
        </main>
      </div>
    </>
  )
}

    