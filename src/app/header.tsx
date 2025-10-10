

"use client";
import { useMediaQuery } from "@/hooks/use-media-query";
import ShimmerButton from "@/components/ui/shimmer-button";
import SkyToggle from "@/components/ui/sky-toggle";
import { cn } from "@/lib/utils";
import { AlignJustify, X, Building, Newspaper, Briefcase, GraduationCap, Globe, Layers, UserPlus, LineChart, Plug, DollarSign, Shield, Code, Users, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, ArrowRight, Phone, FileWarning, Map, HelpCircle, ChevronDown, Star, Laptop, Smartphone, Tablet } from "lucide-react";
import Link from "next/link";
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
import { motion } from "framer-motion";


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
  const [isLegalOpen, setIsLegalOpen] = useState(false);

  const productCards = [
    {
      title: "Website Builder",
      description: "Create responsive websites with ease.",
      icon: <Globe size={24} />,
      href: "/products/website-builder",
    },
    {
      title: "Cloud Platform",
      description: "Deploy and scale apps in the cloud.",
      icon: <Layers size={24} />,
      href: "/products/cloud-platform",
    },
    {
      title: "Team Collaboration",
      description: "Tools to help your teams work better together.",
      icon: <UserPlus size={24} />,
      href: "/products/team-collaboration",
    },
  ];

  const productLinks = [
    {
      title: "Analytics",
      href: "/docs",
      icon: <LineChart size={20} />,
    },
    {
      title: "Integrations",
      href: "/docs/api",
      icon: <Plug size={20} />,
    },
    {
      title: "E-Commerce",
      href: "/integrations",
      icon: <DollarSign size={20} />,
    },
    {
      title: "Security",
      href: "/community",
      icon: <Shield size={20} />,
    },
    {
      title: "API",
      href: "/api",
      icon: <Code size={20} />,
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
      dropdownType: 'products'
    },
    { href: "/courses", label: "Courses" },
    { href: "/free-tools", label: "Free Tools" },
    { 
      href: "/legal", 
      label: "Legal",
      isDropdown: true,
      dropdownType: 'legal'
    },
    { href: "/components", label: "Components" },
  ];

  return (
    <header className="w-full top-0 z-10 absolute lg:z-10 lg:flex lg:items-center px-4 lg:px-8 py-0 mt-4">
      <div 
        className="flex max-w-screen-xl mx-auto w-full items-center relative justify-between h-16 p-2 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border dark:border-neutral-800 border-neutral-200 rounded-xl"
        onMouseLeave={() => setIsLegalOpen(false)}
      >
        <div className="flex items-center gap-2">
          {isMobile && (
            <Drawer.Root
              direction="left"
              open={isOpen}
              onOpenChange={setIsOpen}
            >
              <Drawer.Trigger className="px-3 text-white h-10 grid place-content-center bg-gradient-to-b from-blue-500 from-100% to-blue-700  w-fit rounded-lg">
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
                    <div className="w-full flex justify-between mb-2">
                      <a href="/" className="flex items-center pl-2">
                        <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
                          <span className="text-2xl font-headline font-bold">
                            VNHAX
                          </span>
                        </div>
                      </a>
                      <button
                        className="rounded-md w-fit bg-neutral-950 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600"
                        onClick={() => setIsOpen(false)}
                      >
                        <X />
                      </button>
                    </div>
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "cursor-pointer gap-1 select-none p-2 dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-start font-headline",
                          pathname.startsWith(item.href) &&
                            "dark:text-blue-500 dark:border dark:border-blue-950 text-blue-500 dark:bg-neutral-900 bg-neutral-200",
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </Drawer.Content>
              </Drawer.Portal>
            </Drawer.Root>
          )}
          <a href="/" className="flex items-center pl-2">
            <div className="text-zinc-950 dark:text-white flex gap-2 items-center">
              <span className="text-2xl font-headline font-bold">VNHAX</span>
            </div>
          </a>
        </div>

        {!isMobile && (
           <nav className="absolute left-1/2 -translate-x-1/2 flex gap-2 items-center font-medium">
           {navItems.map((item) => {
             if (item.dropdownType === 'legal') {
               return (
                 <div key={item.href} className="relative" onMouseEnter={() => setIsLegalOpen(true)}>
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
             if (item.isDropdown) {
               return (
                 <DropdownMenu key={item.href}>
                   <DropdownMenuTrigger
                     className={cn(
                       "cursor-pointer gap-1 select-none p-2 dark:text-white dark:hover:text-blue-500 hover:text-blue-500 rounded-md transition-colors duration-200 flex items-center justify-center font-headline outline-none",
                       pathname.startsWith(item.href) &&
                         "dark:text-blue-500 dark:border dark:border-blue-950 text-blue-500 dark:bg-neutral-900 bg-neutral-200"
                     )}
                   >
                     <span>{item.label}</span>
                   </DropdownMenuTrigger>
                   {item.dropdownType === 'products' && (
                     <DropdownMenuContent className="w-[600px] p-4">
                       <div className="grid grid-cols-[2fr,1fr] gap-4">
                         <div className="grid grid-cols-3 gap-2">
                           {productCards.map((card) => (
                             <Link href={card.href} key={card.title}>
                               <Card className="hover:bg-accent transition-colors h-full border-transparent hover:border-border">
                                 <CardHeader>
                                   <div className="text-primary">{card.icon}</div>
                                   <CardTitle>{card.title}</CardTitle>
                                   <CardDescription>{card.description}</CardDescription>
                                 </CardHeader>
                               </Card>
                             </Link>
                           ))}
                         </div>
                         <div className="flex flex-col">
                           <div className="h-full w-px bg-border mx-4" />
                           <div className="flex flex-col justify-center gap-2">
                             {productLinks.map((link) => (
                               <DropdownMenuItem key={link.href} asChild>
                                 <Link href={link.href} className="flex items-center gap-2 cursor-pointer">
                                   {link.icon}
                                   <span>{link.title}</span>
                                 </Link>
                               </DropdownMenuItem>
                             ))}
                           </div>
                         </div>
                       </div>
                     </DropdownMenuContent>
                   )}
                 </DropdownMenu>
               );
             }
             return (
               <Link
                 key={item.href}
                 href={item.href}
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
        )}
        <nav className="flex items-center gap-2">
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
                            <CardTitle className="pt-2">{card.title}</CardTitle>
                            <CardDescription>{card.description}</CardDescription>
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
                              <CardTitle className="text-base">{card.title}</CardTitle>
                              <CardDescription>{card.description}</CardDescription>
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
                              <CardTitle>{card.title}</CardTitle>
                              <CardDescription>{card.description}</CardDescription>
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

    
    

    

    

    
