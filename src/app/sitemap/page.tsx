'use client'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { Home, BookOpen, Shield, FileText, Users, Phone, Rss, Briefcase, Code, Star, Box, Compass, Newspaper, MessageSquare, History, AlertTriangle, UserPlus, Info, Handshake, HelpCircle } from 'lucide-react'
import HomeHeader from '../header'
import { NewsletterSection } from '@/components/ui/newsletter-section'
import { Footer } from '@/components/ui/footer-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'


export default function SitemapPage() {
  const sections = [
    {
      title: 'Main Pages',
      icon: Home,
      links: [
        { name: 'Home', href: '/', icon: Home },
        { name: 'About Us', href: '/about', icon: Info },
        { name: 'Contact Us', href: '/contact', icon: Phone },
        { name: 'Courses', href: '/courses', icon: BookOpen },
        { name: 'Free Tools', href: '/free-tools', icon: Code },
        { name: 'Components', href: '/components', icon: Box },
      ]
    },
    {
      title: 'Community & Programs',
      icon: Users,
      links: [
        { name: 'Blog', href: '/blog', icon: Rss },
        { name: 'FAQ', href: '/faq', icon: HelpCircle },
        { name: 'Apply as Reseller', href: '/reseller', icon: Handshake },
        { name: 'Apply for Streaming', href: '/streaming', icon: MessageSquare },
        { name: 'Content Creator', href: '/content-creator', icon: UserPlus },
      ]
    },
    {
      title: 'Legal Information',
      icon: Shield,
      links: [
        { name: 'Disclaimer', href: '/disclaimer', icon: AlertTriangle },
        { name: 'Privacy Policy', href: '/privacy', icon: Shield },
        { name: 'Terms of Service', href: '/terms', icon: FileText },
      ]
    },
     {
      title: 'Product Information',
      icon: Box,
      links: [
        { name: 'Changelog', href: '/changelog', icon: History },
        { name: 'Products', href: '/products', icon: Compass },
      ]
    },
  ]

  return (
    <>
      <Head>
        <title>Sitemap | Vnhax - Explore Our Website</title>
        <meta name="description" content="Explore the Vnhax sitemap to easily navigate through all our pages, including products, legal information, and community programs." />
        <meta property="og:title" content="Sitemap | Vnhax" />
        <link rel="canonical" href="https://vnhax.com/sitemap" />
      </Head>

      <div className="min-h-screen bg-white dark:bg-black relative">
        <HomeHeader />
        <div className="absolute inset-0 -z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>

        <main className="relative z-10 pt-32 sm:pt-40">
          <div className="text-center pb-12 px-4">
             <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 bg-primary/10 rounded-2xl px-6 py-3 mb-8 border border-primary/20 mx-auto"
            >
              <Compass className="w-5 h-5 text-primary" />
              <span className="text-primary font-semibold tracking-wide">
                SITE NAVIGATION
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-semibold text-black dark:text-white mb-6"
            >
              Vnhax <span className="text-primary">Sitemap</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            >
              Explore all our pages and resources in one place. Easily navigate to any section of our website.
            </motion.p>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <section.icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-semibold text-foreground">{section.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors group">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 flex items-center justify-center text-muted-foreground">
                                <link.icon className="w-4 h-4" />
                              </div>
                              <span className="text-foreground group-hover:text-primary transition-colors">{link.name}</span>
                            </div>
                             <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
        
        <NewsletterSection />
        <Footer />
      </div>
    </>
  )
}
