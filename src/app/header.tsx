
"use client";
import { useMediaQuery } from "@/hooks/use-media-query";
import ShimmerButton from "@/components/ui/shimmer-button";
import SkyToggle from "@/components/ui/sky-toggle";
import { cn } from "@/lib/utils";
import { X, Building, Newspaper, Briefcase, Globe, Layers, UserPlus, LineChart, Plug, DollarSign, Shield, Code, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, ArrowRight, Phone, FileWarning, Map, HelpCircle, ChevronDown, Star, Laptop, Smartphone, Tablet, Radio, ScrollText, ShieldAlert, Search, Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Drawer } from "vaul";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardTitle, CardDescription, CardHeader, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MobileNavDrawer } from "@/components/ui/MobileNavDrawer";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import SlideButton from "../components/ui/slide-button";
import { LiquidGlass } from '@/components/ui/liquid-glass';




export function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>X</title>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export default function HomeHeader() {
  const isMobile = useMediaQuery("(max-width: 992px)");
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();


  const productCards = [
    {
      title: "PC Products",
      description: "PC Gaming Tools and Drivers",
      icon: <Image src="https://iili.io/KNlmswl.png" alt="PC Products" width={32} height={32} />,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <Image src="https://iili.io/KNlDkRR.png" alt="iOS Products" width={32} height={32} />,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <Image src="https://iili.io/KNlbWml.png" alt="Android Products" width={32} height={32} />,
      href: "/products/android",
    },
  ];

  const productLinks = [
    {
      title: "Errors",
      href: "/errors",
      icon: <Image src="https://iili.io/KN09Nuj.png" alt="Errors" width={20} height={20} />,
    },
    {
      title: "Changelog",
      href: "/changelog",
      icon: <Image src="https://iili.io/KN0JM7e.png" alt="Changelog" width={20} height={20} />,
    },
    {
      title: "Apply Reseller",
      href: "/reseller",
      icon: <Image src="https://iili.io/KN0dWFI.png" alt="Apply Reseller" width={20} height={20} />,
    },
    {
      title: "Apply Streaming",
      href: "/streaming",
      icon: <Image src="https://iili.io/KN0FSPR.png" alt="Apply Streaming" width={20} height={20} />,
    },
    {
      title: "Content Creator",
      href: "/content-creator",
      icon: <Image src="https://iili.io/KN0f2dN.png" alt="Content Creator" width={20} height={20} />,
    },
  ];

  const legalLargeCards = [
    {
      icon: <Image src="https://iili.io/KN0CgyB.png" alt="About Us" width={32} height={32} />,
      title: "About Us",
      description: "Learn more about our story and team",
      href: "/about",
    },
    {
      icon: <Image src="https://iili.io/KN0AirX.png" alt="Contact Us" width={32} height={32} />,
      title: "Contact Us",
      description: "Get in touch with our team for support.",
      href: "/contact",
    },
  ]

  const legalRightCards = [
    {
      icon: <Image src="https://iili.io/KN0MC1j.png" alt="Sitemap" width={24} height={24} />,
      title: "Sitemap",
      description: "Explore our site for SEO and crawling.",
      href: "/sitemap",
    },
    {
      icon: <Image src="https://iili.io/KN0W8X9.png" alt="Blog" width={24} height={24} />,
      title: "Blog",
      description: "Insights, tutorials, and announcements.",
      href: "/blog",
    },
    {
      icon: <Image src="https://iili.io/KN0N0MP.png" alt="FAQ" width={24} height={24} />,
      title: "FAQ",
      description: "Find answers to your questions.",
      href: "/faq",
    },
  ]

  const legalBottomCards = [
    {
      icon: <Image src="https://iili.io/KN0RsnV.png" alt="Terms of Service" width={24} height={24} />,
      title: "Terms of Service",
      description: "Understand how we operate.",
      href: "/terms",
    },
    {
      icon: <Image src="https://iili.io/KN07PEB.png" alt="Privacy Policy" width={24} height={24} />,
      title: "Privacy Policy",
      description: "How we protect your data.",
      href: "/privacy",
    },
    {
      icon: <Image src="https://iili.io/KN0EBje.png" alt="Disclaimer" width={24} height={24} />,
      title: "Disclaimer",
      description: "Important legal information.",
      href: "/disclaimer",
    },
  ]


  const navItems = [
    {
      href: "/products",
      label: "Products",
      isDropdown: true,
      dropdownType: 'products',
      icon: <Image src="https://iili.io/KNa2wCB.png" alt="Products" width={20} height={20} />
    },
    { href: "/courses", label: "Courses", icon: <Image src="https://iili.io/KNa2WTx.png" alt="Courses" width={20} height={20} /> },
    { href: "/free-tools", label: "Free Tools", icon: <Image src="https://iili.io/KNa2hQV.png" alt="Free Tools" width={20} height={20} /> },
    { 
      href: "/legal", 
      label: "Legal",
      isDropdown: true,
      dropdownType: 'legal',
      icon: <Briefcase size={20} />
    },
    { href: "/components", label: "Components", icon: <Building size={20} /> },
  ];

  return (
    <header className="w-full top-0 z-50 lg:fixed lg:flex lg:items-center px-4 lg:px-8 py-0 mt-4 lg:mt-4">
      <div 
        className={cn("flex max-w-screen-xl mx-auto w-full items-center relative justify-between h-16 p-2", isMobile ? "bg-card/80 backdrop-blur-md border border-border rounded-xl" : "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border dark:border-neutral-800 border-neutral-200 rounded-xl")}
        onMouseLeave={() => {
          setIsLegalOpen(false);
          setIsProductsOpen(false);
        }}
      >
        {isMobile ? (
            <>
            <a href="/" className="flex items-center pl-2">
              <div className="auto-shimmer-button rounded-md p-2">
                <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
                  <span className="text-2xl font-headline font-bold">VNHAX</span>
                </div>
              </div>
            </a>
            <div className="flex items-center gap-2">
                <button
                onClick={() => {
                    setIsSearchOpen(!isSearchOpen);
                    setIsProductsOpen(false);
                    setIsLegalOpen(false);
                }}
                className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                aria-label="Toggle search"
                >
                <Search className="w-5 h-5 text-foreground" />
                </button>
                <SkyToggle
                  theme={theme}
                  setTheme={setTheme}
                />
                <MobileNavDrawer open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
                  <Button
                    variant="default"
                    size="icon"
                    className="md:hidden z-50 bg-primary hover:bg-primary/90 border-0 text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </MobileNavDrawer>
            </div>
            </>
        ) : (
          <>
            <div className="flex items-center gap-4">
            <a href="/" className="flex items-center">
              <div className="auto-shimmer-button rounded-md p-2">
                <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
                  <span className="text-2xl font-headline font-bold">VNHAX</span>
                </div>
              </div>
            </a>
            </div>
            <nav className="absolute left-1/2 -translate-x-1/2 flex gap-2 items-center font-medium">
              {navItems.map((item) => {
                 if (item.dropdownType === 'products') {
                   return (
                     <div key={item.href} className="relative" onMouseEnter={() => { setIsProductsOpen(true); setIsLegalOpen(false); }}>
                       <button
                         className={cn(
                           "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-primary hover:text-primary rounded-md transition-colors duration-200 flex items-center justify-center font-headline outline-none",
                           (pathname.startsWith(item.href) || isProductsOpen) &&
                             "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-neutral-200"
                         )}
                       >
                         <span>{item.label}</span>
                          <motion.div
                            animate={{ rotate: isProductsOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                       </button>
                     </div>
                   );
                 }
                if (item.dropdownType === 'legal') {
                  return (
                    <div key={item.href} className="relative" onMouseEnter={() => { setIsLegalOpen(true); setIsProductsOpen(false); }}>
                      <button
                        className={cn(
                          "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-primary hover:text-primary rounded-md transition-colors duration-200 flex items-center justify-center font-headline outline-none",
                          (pathname.startsWith(item.href) || isLegalOpen) &&
                            "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-neutral-200"
                        )}
                      >
                        <span>{item.label}</span>
                         <motion.div
                           animate={{ rotate: isLegalOpen ? 180 : 0 }}
                           transition={{ duration: 0.2 }}
                         >
                           <ChevronDown className="w-4 h-4" />
                         </motion.div>
                      </button>
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => { setIsProductsOpen(false); setIsLegalOpen(false); setIsSearchOpen(false); }}
                    className={cn(
                      "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-primary hover:text-primary rounded-md transition-colors duration-200 flex items-center justify-center font-headline",
                      pathname.startsWith(item.href) &&
                        "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-neutral-200"
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <nav className="flex items-center gap-2">
              <button
                 onClick={() => {
                   setIsSearchOpen(!isSearchOpen);
                   setIsProductsOpen(false);
                   setIsLegalOpen(false);
                 }}
                 className="p-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                 aria-label="Toggle search"
               >
                 <Search className="w-5 h-5 text-foreground" />
               </button>
             <SkyToggle
               theme={theme}
               setTheme={setTheme}
             />
             <a
               href="/login"
               className="text-black dark:text-white h-10 items-center flex justify-center px-3 rounded-md"
             >
               Login
             </a>
             <Link href="/signup">
                <LiquidGlass className="h-10 items-center flex justify-center px-4 rounded-full hover-shimmer-button transition-colors border border-blue-500">
                    <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-black dark:text-white">
                        Signup
                    </span>
                </LiquidGlass>
             </Link>
           </nav>
          </>
        )}

        {isProductsOpen && !isMobile && (
          <div 
            className="absolute top-full left-0 right-0 w-full pt-2"
            onMouseLeave={() => setIsProductsOpen(false)}
            onMouseEnter={() => setIsProductsOpen(true)}
          >
            <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200">
              <div className="grid grid-cols-1 md:grid-cols-[4fr,1fr] gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {productCards.map((card) => (
                      <Link href={card.href} key={card.title}>
                        <Card className="dark:bg-[#09090B] dark:border-[#F9FAFB]/10 hover:bg-accent transition-colors h-full border-transparent hover:border-border relative overflow-hidden group hover:shadow-lg bg-white">
                          <div className="absolute inset-0 z-0 opacity-100 transition-opacity duration-300">
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-100 transition-opacity duration-300"></div>
                             <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                          <CardHeader className="relative z-10 h-full flex flex-col justify-between">
                            <div>{card.icon}</div>
                            <div>
                              <CardTitle className="pb-1 font-headline">{card.title}</CardTitle>
                              <CardDescription className="font-headline">{card.description}</CardDescription>
                            </div>
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col justify-center gap-2 border-l border-border pl-6">
                    {productLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground dark:hover:bg-white dark:hover:text-black hover:bg-accent transition-colors p-1 rounded-md">
                        {link.icon}
                        <span className="font-headline">{link.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
            </div>
          </div>
        )}
        
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 10 : -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: isMobile ? 10 : -20 }}
            transition={{ duration: 0.3 }}
            className={cn("absolute left-0 right-0 w-full pt-2", isMobile ? "top-full" : "top-full")}
          >
            <div className={cn("mx-auto p-4 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200", isMobile ? "max-w-[calc(100%-2rem)]" : "max-w-screen-xl")}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  placeholder="Search products, tools, and courses..."
                  className="h-12 w-full rounded-lg border-transparent bg-transparent pl-12 pr-4 text-lg focus:outline-none focus:ring-0"
                  type="search"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )}

        {isLegalOpen && !isMobile && (
          <div
            className="absolute top-full left-0 right-0 w-full pt-2"
            onMouseLeave={() => setIsLegalOpen(false)}
            onMouseEnter={() => setIsLegalOpen(true)}
          >
            <div className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {legalLargeCards.map((card) => (
                    <Link href={card.href} key={card.title}>
                        <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 bg-white dark:bg-card h-full">
                        <div className="absolute inset-0 z-0 opacity-100 transition-opacity duration-300">
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] opacity-20 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <CardHeader className="h-full flex flex-col justify-between relative z-10">
                            {card.icon}
                            <div>
                                <CardTitle className="pt-2 font-headline">{card.title}</CardTitle>
                                <CardDescription className="font-headline">{card.description}</CardDescription>
                            </div>
                        </CardHeader>
                        <ArrowRight className="absolute top-4 right-4 w-6 h-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform -rotate-45 group-hover:rotate-0 z-10" />
                        </Card>
                    </Link>
                  ))}
                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {legalBottomCards.map((card, index) => (
                      <Link href={card.href} key={card.title}>
                        <Card className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card h-full">
                          <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                            <div>
                                <CardTitle className="text-base font-headline">{card.title}</CardTitle>
                                <CardDescription className="font-headline">{card.description}</CardDescription>
                            </div>
                            {card.icon}
                          </CardHeader>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {legalRightCards.map((card, index) => (
                    <Link href={card.href} key={card.title}>
                      <Card className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card h-full">
                        <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                            <div>
                                <CardTitle className="font-headline">{card.title}</CardTitle>
                                <CardDescription className="font-headline">{card.description}</CardDescription>
                            </div>
                            {card.icon}
                        </CardHeader>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
