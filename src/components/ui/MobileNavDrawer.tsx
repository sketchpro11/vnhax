
"use client";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import {
  Menu,
  Grid3x3,
  GraduationCap,
  Lock,
  BookOpen,
  ChevronUp,
  ChevronRight,
  FileText,
  Bell,
  LogIn,
  UserPlus,
  Moon,
  Sun,
  Layers,
  Briefcase,
  Code,
  ShieldAlert,
  ScrollText,
  Users,
  Handshake,
  Radio,
  Phone,
  Map,
  Leaf,
  HelpCircle,
  ShieldCheck,
  FileWarning
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import Link from 'next/link';
import Image from 'next/image';

const productCards = [
    {
      title: "PC Products",
      description: "PC Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFR1t.png" alt="PC Products" width={20} height={20} /></div>,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFa7s.png" alt="iOS Products" width={20} height={20} /></div>,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <div className="p-1.5 bg-black dark:bg-transparent rounded-lg w-fit h-fit"><Image src="https://iili.io/KwbFY2n.png" alt="Android Products" width={20} height={20} /></div>,
      href: "/products/android",
    },
  ];

  const productLinks = [
    { title: "Errors", href: "/errors", icon: <ShieldAlert size={18} /> },
    { title: "Changelog", href: "/changelog", icon: <ScrollText size={18} /> },
    { title: "Apply Reseller", href: "/reseller", icon: <Users size={18} /> },
    { title: "Apply Streaming", href: "/streaming", icon: <Handshake size={18} />},
    { title: "Apply Social Media", href: "/social-media", icon: <Radio size={18} />},
  ];

  const legalLinks = [
      { title: "About Us", href: "/legal/about", icon: <Users size={18} /> },
      { title: "Contact Us", href: "/legal/contact", icon: <Phone size={18} /> },
      { title: "Sitemap", href: "/legal/sitemap", icon: <Map size={18} /> },
      { title: "Blog", href: "/legal/blog", icon: <Leaf size={18} /> },
      { title: "FAQ", href: "/legal/faq", icon: <HelpCircle size={18} /> },
      { title: "Terms of Service", href: "/legal/tos", icon: <FileText size={18} /> },
      { title: "Privacy Policy", href: "/legal/privacy", icon: <ShieldCheck size={18} /> },
      { title: "Disclaimer", href: "/legal/disclaimer", icon: <FileWarning size={18} /> },
  ]


export const MobileNavDrawer = ({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) => {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();

  const handleAccordionToggle = (value: string) => {
    setOpenAccordion(openAccordion === value ? null : value);
  };
  
  const NavItem = ({
    icon: Icon,
    label,
    badge,
    onClick,
    isAccordion,
    isOpen,
    href
  }: {
    icon: any;
    label: string;
    badge?: number;
    onClick?: () => void;
    isAccordion?: boolean;
    isOpen?: boolean;
    href?: string;
  }) => {
    const content = (
      <div
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
          "hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item active:scale-[0.98]"
        )}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="flex-1 text-left font-medium">{label}</span>
        {badge !== undefined && (
          <span className="px-2.5 py-0.5 bg-gradient-to-r from-badge-orange to-badge-yellow text-white text-xs font-bold rounded-full shadow-sm">
            {badge}
          </span>
        )}
        {isAccordion && (
          <ChevronUp
            className={cn(
              "w-4 h-4 transition-transform duration-200",
              !isOpen && "rotate-180"
            )}
          />
        )}
      </div>
    );

    if (href) {
      return <Link href={href}>{content}</Link>;
    }

    return <button onClick={onClick} className="w-full">{content}</button>;
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="left"
        className="w-[300px] p-0 bg-drawer-bg border-drawer-divider flex flex-col shadow-2xl"
      >
        <SheetHeader className="p-5 pb-0">
            <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
        </SheetHeader>
        
        {/* Header with User Profile */}
        <div className="p-5 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-14 h-14 border-2 border-primary/20 shadow-md">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=vnhax" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">VN</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-drawer-bg" />
              </div>
              <div>
                <p className="text-xs text-drawer-item-muted font-medium">Hello 👋</p>
                <p className="text-xl font-bold text-drawer-item bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  VNHAX
                </p>
              </div>
            </div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent" />
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1 scrollbar-thin">
           <div>
            <NavItem 
              icon={Layers} 
              label="Products" 
              isAccordion 
              isOpen={openAccordion === 'products'}
              onClick={() => handleAccordionToggle('products')}
            />
            <AnimatePresence>
            {openAccordion === 'products' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="pl-4 overflow-hidden"
              >
                  <div className="pt-2 space-y-2">
                    {productCards.map(card => (
                        <Link href={card.href} key={card.title}>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-drawer-hover">
                                {card.icon}
                                <div>
                                    <p className="text-sm font-medium text-drawer-item">{card.title}</p>
                                    <p className="text-xs text-drawer-item-muted">{card.description}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                    <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent my-2" />
                    <div className="grid grid-cols-2 gap-1">
                        {productLinks.map(link => (
                            <Link href={link.href} key={link.title}>
                                <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item text-sm">
                                    {link.icon}
                                    <span>{link.title}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                  </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          <NavItem icon={GraduationCap} label="Courses" badge={3} href="/courses"/>
          <NavItem icon={Code} label="Free Tools" href="/free-tools" />

          <div className="py-2">
            <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent mx-2" />
          </div>
          
           <div>
            <NavItem 
              icon={Briefcase} 
              label="Legal" 
              isAccordion 
              isOpen={openAccordion === 'legal'}
              onClick={() => handleAccordionToggle('legal')}
            />
            <AnimatePresence>
            {openAccordion === 'legal' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="pl-4 overflow-hidden"
              >
                  <div className="pt-2 grid grid-cols-2 gap-1">
                      {legalLinks.map(link => (
                          <Link href={link.href} key={link.title}>
                              <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item text-sm">
                                  {link.icon}
                                  <span>{link.title}</span>
                              </div>
                          </Link>
                      ))}
                  </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          <NavItem icon={FileText} label="Components" href="/components" />
          <NavItem icon={Bell} label="Notifications" badge={8} href="/notifications" />

          <div className="py-3">
            <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent mx-2" />
          </div>

          {/* Theme Toggle */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-drawer-item-muted" />
                ) : (
                  <Sun className="w-5 h-5 text-drawer-item-muted" />
                )}
                <span className="text-drawer-item-muted font-medium">
                  {theme === "dark" ? "Dark Mode" : "Light Mode"}
                </span>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="p-5 pt-3 space-y-2 border-t border-drawer-divider bg-drawer-bg">
          <Button 
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
            asChild
          >
            <Link href="/login">
                <LogIn className="w-4 h-4 mr-2" />
                Login
            </Link>
          </Button>
          <Button 
            variant="outline"
            className="w-full border-2 border-primary/20 hover:bg-primary/5 text-drawer-item font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
            asChild
          >
            <Link href="/signup">
                <UserPlus className="w-4 h-4 mr-2" />
                Sign Up
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

    