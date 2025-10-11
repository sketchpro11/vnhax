
"use client";
import { useMediaQuery } from "@/hooks/use-media-query";
import ShimmerButton from "@/components/ui/shimmer-button";
import SkyToggle from "@/components/ui/sky-toggle";
import { cn } from "@/lib/utils";
import { AlignJustify, X, Building, Newspaper, Briefcase, GraduationCap, Globe, Layers, UserPlus, LineChart, Plug, DollarSign, Shield, Code, Users, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, ArrowRight, Phone, FileWarning, Map, HelpCircle, ChevronDown, Star, Laptop, Smartphone, Tablet, Radio, ScrollText, ShieldAlert, Search } from "lucide-react";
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

interface HomeHeaderProps {
  localTheme: "light" | "dark";
  setLocalTheme: (theme: "light" | "dark") => void;
}

export default function HomeHeader({
  localTheme,
  setLocalTheme,
}: HomeHeaderProps) {
  const isMobile = useMediaQuery("(max-width: 992px)");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const productCards = [
    {
      title: "PC Products",
      description: "PC Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFR1t.png" alt="PC Products" width={24} height={24} /></div>,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFa7s.png" alt="iOS Products" width={24} height={24} /></div>,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFY2n.png" alt="Android Products" width={24} height={24} /></div>,
      href: "/products/android",
    },
  ];

  const productLinks = [
    {
      title: "Errors",
      href: "/errors",
      icon: <ShieldAlert size={20} />,
    },
    {
      title: "Changelog",
      href: "/changelog",
      icon: <ScrollText size={20} />,
    },
    {
      title: "Apply Reseller",
      href: "/reseller",
      icon: <Users size={20} />,
    },
    {
      title: "Apply Streaming",
      href: "/streaming",
      icon: <Handshake size={20} />,
    },
    {
      title: "Apply Social Media",
      href: "/social-media",
      icon: <Radio size={20} />,
    },
  ];

  const legalLargeCards = [
    {
      icon: <Users className="w-8 h-8 text-muted-foreground" />,
      title: "About Us",
      description: "Learn more about our story and team",
    },
    {
      icon: <Phone className="w-8 h-8 text-muted-foreground" />,
      title: "Contact Us",
      description: "Get in touch with our team for support.",
    },
  ]

  const legalRightCards = [
    {
      icon: <Map className="w-6 h-6 text-muted-foreground" />,
      title: "Sitemap",
      description: "Explore our site for SEO and crawling.",
    },
    {
      icon: <Leaf className="w-6 h-6 text-muted-foreground" />,
      title: "Blog",
      description: "Insights, tutorials, and announcements.",
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-muted-foreground" />,
      title: "FAQ",
      description: "Find answers to your questions.",
    },
  ]

  const legalBottomCards = [
    {
      icon: <FileText className="w-6 h-6 text-muted-foreground" />,
      title: "Terms of Service",
      description: "Understand how we operate.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-muted-foreground" />,
      title: "Privacy Policy",
      description: "How we protect your data.",
    },
    {
      icon: <FileWarning className="w-6 h-6 text-muted-foreground" />,
      title: "Disclaimer",
      description: "Important legal information.",
    },
  ]


  const navItems = [
    {
      href: "/products",
      label: "Products",
      isDropdown: true,
      dropdownType: 'products',
      icon: <Layers size={20} />
    },
    { href: "/courses", label: "Courses", icon: <GraduationCap size={20} /> },
    { href: "/free-tools", label: "Free Tools", icon: <Code size={20} /> },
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
    <header className="w-full top-0 z-10 absolute lg:z-10 lg:flex lg:items-center px-4 lg:px-8 py-0 mt-4">
      <div 
        className="flex max-w-screen-xl mx-auto w-full items-center relative justify-between h-16 p-2 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border dark:border-neutral-800 border-neutral-200 rounded-xl"
        onMouseLeave={() => {
          setIsLegalOpen(false);
          setIsProductsOpen(false);
        }}
      >
        <div className="flex items-center gap-4">
          <a href="/" className="flex items-center pl-2">
            <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
              <span className="text-2xl font-headline font-bold">VNHAX</span>
            </div>
          </a>
        </div>
        
        {isMobile ? (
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
              isDark={localTheme === "dark"}
              onChange={() => setLocalTheme(localTheme === "dark" ? "light" : "dark")}
            />
            <Drawer.Root
              direction="left"
              open={isOpen}
              onOpenChange={setIsOpen}
            >
              <Drawer.Trigger className="px-3 text-white h-10 grid place-content-center bg-blue-600 hover:bg-blue-700 w-fit rounded-lg">
                <AlignJustify />
              </Drawer.Trigger>
              <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
                <Drawer.Content
                  className="left-2 top-2 bottom-2 fixed z-50 outline-none w-72 flex"
                  style={
                    {
                      "--initial-transform": "calc(100% + 8px)",
                    } as React.CSSProperties
                  }
                >
                  <div className="dark:bg-black bg-white border border-neutral-200 dark:border-neutral-800 p-2 h-full w-full grow flex flex-col rounded-[16px]">
                    <div className="w-full flex justify-between items-center mb-4 p-2">
                      <a href="/" className="flex items-center">
                        <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
                          <span className="text-xl font-headline font-bold">
                            VNHAX
                          </span>
                        </div>
                      </a>
                      <button
                        className="rounded-md w-fit p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        <X size={20} />
                      </button>
                    </div>
                     <div className="relative mb-4 px-2">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          placeholder="Search..."
                          className="h-10 w-full rounded-md border border-border bg-transparent pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                          type="search"
                        />
                      </div>
                    <nav className="flex flex-col gap-1 p-2">
                    <Accordion type="single" collapsible value={openAccordion} onValueChange={setOpenAccordion}>
                    {navItems.map((item) => (
                      item.isDropdown ? (
                         <AccordionItem value={item.dropdownType!} key={item.href} className="border-b-0">
                          <AccordionTrigger className={cn("cursor-pointer gap-3 select-none p-2 dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-start font-medium text-foreground no-underline hover:no-underline",
                          (pathname.startsWith(item.href) || openAccordion === item.dropdownType) && "dark:text-blue-500 text-blue-500 dark:bg-neutral-900 bg-neutral-200")}>
                            <div className="flex items-center gap-3">
                              {item.icon}
                              <span>{item.label}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="overflow-hidden">
                            <AnimatePresence>
                            {openAccordion === item.dropdownType && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="pl-4 border-l border-border ml-5"
                              >
                                {item.dropdownType === 'products' && (
                                  <div className="pt-2 flex flex-col gap-2">
                                    {productCards.map(card => (
                                      <Link key={card.href} href={card.href} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent dark:hover:bg-neutral-800">
                                        {card.icon}
                                        <div>
                                          <p className="font-semibold text-sm">{card.title}</p>
                                          <p className="text-xs text-muted-foreground">{card.description}</p>
                                        </div>
                                      </Link>
                                    ))}
                                    <Separator className="my-2"/>
                                    {productLinks.map(link => (
                                       <Link key={link.href} href={link.href} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent dark:hover:bg-neutral-800 text-sm">
                                         {link.icon}
                                         <span>{link.title}</span>
                                       </Link>
                                    ))}
                                  </div>
                                )}
                                {item.dropdownType === 'legal' && (
                                  <div className="pt-2 flex flex-col gap-2">
                                     {legalLargeCards.map((card, index) => (
                                       <Link key={index} href="#" className="flex items-center gap-3 p-2 rounded-md hover:bg-accent dark:hover:bg-neutral-800">
                                         {card.icon}
                                         <div>
                                          <p className="font-semibold text-sm">{card.title}</p>
                                          <p className="text-xs text-muted-foreground">{card.description}</p>
                                        </div>
                                       </Link>
                                     ))}
                                     <Separator className="my-2"/>
                                     {[...legalRightCards, ...legalBottomCards].map((card, index) => (
                                       <Link key={index} href="#" className="flex items-center gap-3 p-2 rounded-md hover:bg-accent dark:hover:bg-neutral-800 text-sm">
                                         {card.icon}
                                          <span>{card.title}</span>
                                       </Link>
                                     ))}
                                  </div>
                                )}
                              </motion.div>
                            )}
                            </AnimatePresence>
                          </AccordionContent>
                         </AccordionItem>
                      ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenAccordion(null)}
                        className={cn(
                          "cursor-pointer gap-3 select-none p-2 dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-start font-medium text-foreground",
                          pathname.startsWith(item.href) &&
                            "dark:text-blue-500 text-blue-500 dark:bg-neutral-900 bg-neutral-200",
                        )}
                      >
                         {item.icon}
                        <span>{item.label}</span>
                      </Link>
                      )
                    ))}
                    </Accordion>
                    </nav>
                  </div>
                </Drawer.Content>
              </Drawer.Portal>
            </Drawer.Root>
          </div>
        ) : (
          <>
            <nav className="absolute left-1/2 -translate-x-1/2 flex gap-2 items-center font-medium">
              {navItems.map((item) => {
                 if (item.dropdownType === 'products') {
                   return (
                     <div key={item.href} className="relative" onMouseEnter={() => { setIsProductsOpen(true); setIsLegalOpen(false); }}>
                       <button
                         className={cn(
                           "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-center font-headline outline-none",
                           (pathname.startsWith(item.href) || isProductsOpen) &&
                             "dark:text-blue-500 dark:border dark:border-blue-950 text-blue-500 dark:bg-neutral-900 bg-neutral-200"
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
                          "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-center font-headline outline-none",
                          (pathname.startsWith(item.href) || isLegalOpen) &&
                            "dark:text-blue-500 dark:border dark:border-blue-950 text-blue-500 dark:bg-neutral-900 bg-neutral-200"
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
                      "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-center font-headline",
                      pathname.startsWith(item.href) &&
                        "dark:text-blue-500 dark:border dark:border-blue-950 text-blue-500 dark:bg-neutral-900 bg-neutral-200"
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
               isDark={localTheme === "dark"}
               onChange={() => setLocalTheme(localTheme === "dark" ? "light" : "dark")}
             />
             <a
               href="/login"
               className="text-black dark:text-white h-10 items-center flex justify-center px-3 rounded-md"
             >
               Login
             </a>
             <Link href="/signup">
               <ShimmerButton
                 background="#334cec"
                 className="h-10 items-center flex justify-center px-3 rounded-md"
               >
                 <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white">
                   Signup
                 </span>
               </ShimmerButton>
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
        
        {isSearchOpen && !isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 w-full pt-2"
            onMouseLeave={() => setIsSearchOpen(false)}
          >
            <div className="max-w-screen-xl mx-auto p-4 rounded-xl bg-gray-50 dark:bg-black border dark:border-neutral-800 border-neutral-200">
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
                  {legalLargeCards.map((card, index) => (
                    <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 bg-white dark:bg-card">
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
                  ))}
                  <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {legalBottomCards.map((card, index) => (
                      <Card key={index} className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card">
                        <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                          <div>
                              <CardTitle className="text-base font-headline">{card.title}</CardTitle>
                              <CardDescription className="font-headline">{card.description}</CardDescription>
                          </div>
                          {card.icon}
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {legalRightCards.map((card, index) => (
                    <Card key={index} className="group hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 bg-white dark:bg-card">
                      <CardHeader className="flex flex-row items-center justify-between w-full h-full">
                          <div>
                              <CardTitle className="font-headline">{card.title}</CardTitle>
                              <CardDescription className="font-headline">{card.description}</CardDescription>
                          </div>
                          {card.icon}
                      </CardHeader>
                    </Card>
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

    