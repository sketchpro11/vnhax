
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
      href: "/products/pc",
      icon: <Image src="https://iili.io/KNlmswl.png" alt="PC Products" width={20} height={20} className="bg-[#F9FAFB] rounded-md" />
    },
    {
      title: "iOS Products",
      href: "/products/ios",
       icon: <Image src="https://iili.io/KNlDkRR.png" alt="iOS Products" width={20} height={20} className="bg-[#F9FAFB] rounded-md" />
    },
    {
      title: "Android Products",
      href: "/products/android",
      icon: <Image src="https://iili.io/KNlbWml.png" alt="Android Products" width={20} height={20} className="bg-[#F9FAFB] rounded-md" />
    },
  ];

  const productLinks = [
    { title: "Errors", href: "/errors", icon: <Image src="https://iili.io/KN09Nuj.png" alt="Errors" width={18} height={18} /> },
    { title: "Changelog", href: "/changelog", icon: <Image src="https://iili.io/KN0JM7e.png" alt="Changelog" width={18} height={18} /> },
    { title: "Apply Reseller", href: "/reseller", icon: <Image src="https://iili.io/KN0dWFI.png" alt="Apply Reseller" width={18} height={18} /> },
    { title: "Apply Streaming", href: "/streaming", icon: <Image src="https://iili.io/KN0FSPR.png" alt="Apply Streaming" width={18} height={18} />},
    { title: "Apply Social Media", href: "/social-media", icon: <Image src="https://iili.io/KN0f2dN.png" alt="Apply Social Media" width={18} height={18} />},
  ];

  const legalLinks = [
      { title: "About Us", href: "/legal/about", icon: <Image src="https://iili.io/KN0CgyB.png" alt="About Us" width={18} height={18} /> },
      { title: "Contact Us", href: "/legal/contact", icon: <Image src="https://iili.io/KN0AirX.png" alt="Contact Us" width={18} height={18} /> },
      { title: "Sitemap", href: "/legal/sitemap", icon: <Image src="https://iili.io/KN0MC1j.png" alt="Sitemap" width={18} height={18} /> },
      { title: "Blog", href: "/legal/blog", icon: <Image src="https://iili.io/KN0W8X9.png" alt="Blog" width={18} height={18} /> },
      { title: "FAQ", href: "/legal/faq", icon: <Image src="https://iili.io/KN0N0MP.png" alt="FAQ" width={18} height={18} /> },
      { title: "Terms of Service", href: "/legal/tos", icon: <Image src="https://iili.io/KN0RsnV.png" alt="Terms of Service" width={18} height={18} /> },
      { title: "Privacy Policy", href: "/legal/privacy", icon: <Image src="https://iili.io/KN07PEB.png" alt="Privacy Policy" width={18} height={18} /> },
      { title: "Disclaimer", href: "/legal/disclaimer", icon: <Image src="https://iili.io/KN0EBje.png" alt="Disclaimer" width={18} height={18} /> },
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
    href,
    iconNode
  }: {
    icon?: any;
    label: string;
    badge?: number;
    onClick?: () => void;
    isAccordion?: boolean;
    isOpen?: boolean;
    href?: string;
    iconNode?: React.ReactNode;
  }) => {
    const content = (
      <div
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
          "hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item active:scale-[0.98]"
        )}
      >
        {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
        {iconNode && <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">{iconNode}</div>}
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

  const SubMenuItem = ({ title, href, icon }: { title: string; href: string; icon: React.ReactNode }) => (
    <Link href={href}>
      <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-drawer-hover text-drawer-item-muted hover:text-drawer-item">
        <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
        <p className="text-sm font-medium">{title}</p>
      </div>
    </Link>
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="left"
        className="w-[300px] p-0 bg-drawer-bg border-r-0 border-drawer-divider flex flex-col shadow-2xl rounded-tr-2xl rounded-br-2xl"
      >
        <SheetHeader className="p-5 pb-0">
            <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
        </SheetHeader>
        
        {/* Header with User Profile */}
        <div className="p-5 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-14 h-14 border-2 border-primary/20 shadow-md">
                  <AvatarImage src="https://iili.io/KN7eSlj.jpg" />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">VN</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-drawer-bg" />
              </div>
              <div>
                <p className="text-xs text-drawer-item-muted font-medium">Hello 👋</p>
                <p className="text-xl font-bold text-drawer-item">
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
              iconNode={<Image src="https://iili.io/KNa2wCB.png" alt="Products" width={20} height={20} />}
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
                  <div className="pt-2 space-y-0.5">
                    {[...productCards, ...productLinks].map(item => <SubMenuItem key={item.href} {...item} />)}
                  </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          <NavItem iconNode={<Image src="https://iili.io/KNa2WTx.png" alt="Courses" width={20} height={20} />} label="Courses" badge={3} href="/courses"/>
          <NavItem iconNode={<Image src="https://iili.io/KNa2hQV.png" alt="Free Tools" width={20} height={20} />} label="Free Tools" href="/free-tools" />

          <div className="py-2">
            <div className="h-px bg-gradient-to-r from-transparent via-drawer-divider to-transparent mx-2" />
          </div>
          
           <div>
            <NavItem 
              iconNode={<Image src="https://iili.io/KN1KMZu.png" alt="Legal" width={20} height={20} />}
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
                  <div className="pt-2 space-y-0.5">
                      {legalLinks.map(link => (
                          <SubMenuItem key={link.href} {...link} />
                      ))}
                  </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          <NavItem iconNode={<Image src="https://iili.io/KN1BEuI.png" alt="Components" width={20} height={20} />} label="Components" href="/components" />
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
