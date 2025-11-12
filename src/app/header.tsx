
"use client";
import { useMediaQuery } from "@/hooks/use-media-query";
import ShimmerButton from "@/components/ui/shimmer-button";
import SkyToggle from "@/components/ui/sky-toggle";
import { cn } from "@/lib/utils";
import { X, Building, Newspaper, Briefcase, Globe, Layers, UserPlus, LineChart, Plug, DollarSign, Shield, Code, Handshake, Leaf, ShieldCheck, RefreshCcw, FileText, ArrowRight, Phone, FileWarning, Map, HelpCircle, ChevronDown, Star, Laptop, Smartphone, Tablet, Radio, ScrollText, ShieldAlert, Search, Menu, Users } from "lucide-react";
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
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M4.938 3.586c-.585.586-.585 1.528-.585 3.414v7h15.294V7c0-1.886 0-2.828-.586-3.414C18.475 3 17.532 3 15.647 3H8.353c-1.886 0-2.829 0-3.415.586Z" opacity=".5"/><path fillRule="evenodd" d="m21.391 16.336l.088.092a2 2 0 0 1 .52 1.284l.001.127c0 .15 0 .224-.004.287a2 2 0 0 1-1.87 1.87a5.006 5.006 0 0 1-.287.004H4.161c-.15 0-.224 0-.287-.004a2 2 0 0 1-1.87-1.87C2 18.063 2 17.988 2 17.84l.001-.127a2 2 0 0 1 .52-1.284l.088-.092L3.903 15h16.194l1.294 1.336ZM8.75 18a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd"/><path d="M12.75 5.75a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0Z"/></g></svg>,
      href: "/products/pc",
    },
    {
      title: "iOS Products",
      description: "iOS iPhone & iPad Gaming Tools and Drivers",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M20 9.801v4.067c0 3.833 0 5.75-1.172 6.941C17.657 22 15.771 22 12 22c-3.771 0-5.657 0-6.828-1.191C4 19.619 4 17.701 4 13.868V9.8c0-3.833 0-5.75 1.172-6.94c.375-.383.825-.642 1.386-.819c.353-.11.728.047.942.35l.154.236c.634.97.855 1.307 1.368 1.631c.11.07.224.132.342.186c.591.274 1.273.274 2.636.274c1.363 0 2.044 0 2.636-.274a2.83 2.83 0 0 0 .342-.186c.513-.324.734-.662 1.368-1.631l.154-.235c.2-.305.564-.467.91-.36c.577.176 1.036.438 1.418.827C20 4.051 20 5.968 20 9.801Z" opacity=".5"/><path d="M8.25 18.984c0-.417.336-.755.75-.755h6c.414 0 .75.338.75.755a.752.752 0 0 1-.75.754H9a.752.752 0 0 1-.75-.754Z"/></g></svg>,
      href: "/products/ios",
    },
    {
      title: "Android Products",
      description: "Android Root & Non-Rooted Gaming Tools",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M20 14v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5zm-5-7a1 1 0 1 0 0 2a1 1 0 0 0 0-2M9 7a1 1 0 1 0 0 2a1 1 0 0 0 0-2" /><path fill="currentColor" fillRule="evenodd" d="M12 3c1.33 0 2.584.324 3.687.899l.606-.606a1 1 0 1 1 1.414 1.414l-.35.35A7.98 7.98 0 0 1 20 11v1H4v-1a7.98 7.98 0 0 1 2.644-5.942l-.351-.35a1 1 0 1 1 1.414-1.415l.606.606A8 8 0 0 1 12 3" opacity=".3"/></svg>,
      href: "/products/android",
    },
  ];

  const productLinks = [
    {
      title: "Errors",
      href: "/errors",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><g fill="none"><path fill="currentColor" fillOpacity=".16" d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" d="M12 16h.008M12 8v5m10-1c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10"/></g></svg>,
    },
    {
      title: "Changelog",
      href: "/changelog",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M3.255 3.667A1.01 1.01 0 0 1 4.022 2H16.5c3.464 0 5.629 3.75 3.897 6.75A4.5 4.5 0 0 1 16.5 11H4.022a1.01 1.01 0 0 1-.767-1.667l.754-.88a3 3 0 0 0 0-3.905l-.754-.88z" opacity=".3"/><path fill="currentColor" fillRule="evenodd" d="M3 16.5A4.5 4.5 0 0 1 7.5 12h12.478a1.01 1.01 0 0 1 .767 1.667l-.755.88a3 3 0 0 0 0 3.905l.755.88A1.01 1.01 0 0 1 19.978 21H7.5A4.5 4.5 0 0 1 3 16.5"/></svg> ,
    },
    {
      title: "Apply Reseller",
      href: "/reseller",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" fillOpacity=".25" fillRule="evenodd" d="M5.058 12a.058.058 0 0 0-.058.059V19c0 .943 0 1.414.293 1.707C5.586 21 6.057 21 7 21h10c.943 0 1.414 0 1.707-.293C19 20.414 19 19.943 19 19v-6.941a.059.059 0 0 0-.058-.059h-1.278c-.141 0-.318 0-.475-.017a1.487 1.487 0 0 1-.697-.25a.186.186 0 0 0-.207-.003a1.605 1.605 0 0 1-.666-.24c-.222.03-.484.03-.709.03h-1.563c-.178 0-.393 0-.581-.024l-.645-.082c-.442-.054.2-.054-.242 0l-.645.082c-.188.024-.403.024-.581.024H9.09c-.225 0-.487 0-.709-.03a1.606 1.606 0 0 1-.666-.24a.186.186 0 0 0-.207.003c-.25.173-.504.228-.697.25a4.426 4.426 0 0 1-.475.017h-.029zm.876-1c-.497 0-.94-.445-.712-.886c.221-.43.632-.724 1.453-1.31l3-2.143C10.798 5.859 11.36 5.458 12 5.458c.64 0 1.202.4 2.325 1.203l3 2.143c.821.586 1.232.88 1.453 1.31c.227.441-.215.886-.712.886h-.373c-.335 0-.503 0-.631-.09a.503.503 0 0 1-.161-.203c-.044-.089-.087-.204-.144-.356l-.21-.56l-.434-1.156l-.017-.045c-.22-.585-.329-.878-.415-.857c-.087.021-.048.332.03.952l.005.047l.144 1.144c.048.386.078.63.031.8a.405.405 0 0 1-.083.155c-.149.169-.413.169-.94.169h-1.485c-.42 0-.63 0-.772-.125a.387.387 0 0 1-.087-.112c-.062-.116-.088-.284-.121-.54l-.013-.099l-.18-1.44l-.005-.046l-.007-.05c-.073-.588-.11-.882-.198-.882c-.088 0-.125.294-.198.882l-.007.05l-.005.045l-.18 1.441l-.013.1c-.032.255-.059.423-.12.54a.387.387 0 0 1-.088.11c-.141.126-.351.126-.772.126H9.133c-.528 0-.792 0-.941-.17a.373.373 0 0 1-.083-.154c-.047-.17-.017-.414.031-.8l.143-1.143v-.001l.006-.047c.078-.62.117-.93.03-.952c-.086-.021-.196.272-.415.857l-.017.044v.001L7.454 9.79l-.21.561c-.058.152-.1.267-.145.356a.504.504 0 0 1-.16.204c-.13.089-.297.089-.632.089z" clipRule="evenodd"/><path fill="currentColor" d="M4.621 4.515c.182-.728.273-1.091.544-1.303C5.437 3 5.812 3 6.562 3h10.876c.75 0 1.125 0 1.397.212c.27.212.362.575.544 1.303l1.466 5.864c.071.286.107.429.032.525c-.075.096-.223.096-.517.096h-2.616c-.358 0-.538 0-.67-.099c-.133-.099-.185-.27-.288-.614l-.689-2.295c-.216-.722-.324-1.083-.414-1.066c-.089.018-.051.393.024 1.143L15.89 9.9c.051.514.077.771-.072.935c-.149.165-.407.165-.923.165h-1.49c-.43 0-.645 0-.788-.13c-.143-.128-.164-.342-.207-.77l-.211-2.11c-.072-.723-.108-1.085-.199-1.085c-.09 0-.127.362-.199 1.085l-.211 2.11c-.043.428-.064.642-.207.77c-.143.13-.358.13-.788.13h-1.49c-.516 0-.774 0-.923-.165c-.15-.164-.123-.42-.072-.935l.183-1.831c.075-.75.113-1.125.023-1.143c-.089-.017-.197.344-.413 1.066l-.69 2.295c-.102.344-.154.515-.287.614c-.132.099-.312.099-.67.099H3.64c-.294 0-.442 0-.517-.096c-.075-.096-.04-.24.032-.525zM12.5 15h-1a2 2 0 0 0-2 2v3.85c0 .083.067.15.15.15h4.7a.15.15 0 0 0 .15-.15V17a2 2 0 0 0-2-2"/></svg>,
    },
    {
      title: "Apply Streaming",
      href: "/streaming",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="m10.667 6.134l-.502-.355A4.241 4.241 0 0 0 7.715 5h-.612c-.405 0-.813.025-1.194.16c-2.383.846-4.022 3.935-3.903 10.943c.024 1.412.354 2.972 1.628 3.581A3.2 3.2 0 0 0 5.027 20a2.74 2.74 0 0 0 1.53-.437c.41-.268.77-.616 1.13-.964c.444-.43.888-.86 1.424-1.138a4.106 4.106 0 0 1 1.89-.461H13c.658 0 1.306.158 1.89.46c.536.279.98.709 1.425 1.139c.36.348.72.696 1.128.964c.39.256.895.437 1.531.437a3.2 3.2 0 0 0 1.393-.316c1.274-.609 1.604-2.17 1.628-3.581c.119-7.008-1.52-10.097-3.903-10.942C17.71 5.025 17.3 5 16.897 5h-.612a4.24 4.24 0 0 0-2.45.78l-.502.354a2.308 2.308 0 0 1-2.666 0Z" opacity=".5"/><path d="M16.75 9a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Zm-9.25.25a.75.75 0 0 1 .75.75v.75H9a.75.75 0 0 1 0 1.5h-.75V13a.75.75 0 0 1-1.5 0v-.75H6a.75.75 0 0 1 0-1.5h.75V10a.75.75 0 0 1 .75-.75Zm11.5 2a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0Zm-3.75.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Zm2.25.75a.75.75 0 1 0-1.5 0a.75.75 0 0 0 1.5 0Z"/></g></svg>,
    },
    {
      title: "Content Creator",
      href: "/content-creator",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M2 11.5c0-3.287 0-4.931.908-6.038a4 4 0 0 1 .554-.554C4.57 4 6.212 4 9.5 4c3.287 0 4.931 0 6.038.908a4 4 0 0 1 .554.554C17 6.57 17 8.212 17 11.5v1c0 3.287 0 4.931-.908 6.038a4.001 4.001 0 0 1-.554.554C14.43 20 12.788 20 9.5 20c-3.287 0-4.931 0-6.038-.908a4 4 0 0 1-.554-.554C2 17.43 2 15.788 2 12.5v-1Z" opacity=".5"/><path d="m17 9.5l.658-.329c1.946-.973 2.92-1.46 3.63-1.02c.712.44.712 1.528.712 3.703v.292c0 2.176 0 3.263-.711 3.703c-.712.44-1.685-.047-3.63-1.02L17 14.5v-5ZM9.5 7.75a.75.75 0 0 1 .576.27l2.5 3a.75.75 0 1 1-1.152.96l-1.174-1.409V15.5a.75.75 0 1 1-1.5 0v-4.928L7.576 11.98a.75.75 0 0 1-1.152-.96l2.5-3a.75.75 0 0 1 .576-.27Z"/></g></svg>,
    },
  ];

  const legalLargeCards = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M12 13c2.396 0 4.575.694 6.178 1.671c.8.49 1.484 1.065 1.978 1.69c.486.616.844 1.352.844 2.139c0 .845-.411 1.511-1.003 1.986c-.56.45-1.299.748-2.084.956c-1.578.417-3.684.558-5.913.558s-4.335-.14-5.913-.558c-.785-.208-1.524-.506-2.084-.956C3.41 20.01 3 19.345 3 18.5c0-.787.358-1.523.844-2.139c.494-.625 1.177-1.2 1.978-1.69C7.425 13.694 9.605 13 12 13" /><path fill="currentColor" d="M12 2c3.849 0 6.255 4.167 4.33 7.5A5 5 0 0 1 12 12c-3.849 0-6.255-4.167-4.33-7.5A5 5 0 0 1 12 2" opacity=".3"/></svg>,
      title: "About Us",
      description: "Learn more about our story and team",
      href: "/about",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M6 2a2 2 0 0 0-2 2v1a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" opacity=".3"/><path fill="currentColor" fillRule="evenodd" d="M8.5 6A1.5 1.5 0 0 0 7 7.5v1A1.5 1.5 0 0 0 8.5 10h7A1.5 1.5 0 0 0 17 8.5v-1A1.5 1.5 0 0 0 15.5 6z"/></svg>,
      title: "Contact Us",
      description: "Get in touch with our team for support.",
      href: "/contact",
    },
  ]

  const legalRightCards = [
    {
      icon: <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5 13H1m0-2h4m14 0h4m0 2h-4m-6-8V1m-2 0v4m0 14v4m2 0v-4"/><path fill="#b2b2b2" d="M14 19a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-2a1 1 0 0 1-1-1V6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1H6a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z"/><path fill="#e3e3e3" d="M19 11v-1a1 1 0 0 0-1-1h-2a1 1 0 0 1-1-1V6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1H6a1 1 0 0 0-1 1v1z"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M14 19a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-2a1 1 0 0 1-1-1V6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1H6a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z"/></g></svg>,
      title: "Sitemap",
      description: "Explore our site for SEO and crawling.",
      href: "/sitemap",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M4 5a3 3 0 0 1 3-3h11a2 2 0 0 1 2 2v12.99c0 .168-.038.322-.113.472l-.545 1.09a1 1 0 0 0 0 .895l.543 1.088A1 1 0 0 1 19 22H7a3 3 0 0 1-3-3z" opacity=".3"/><path fill="currentColor" fillRule="evenodd" d="M10 7a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2zM7 18h10.408a3 3 0 0 0 0 2H7a1 1 0 1 1 0-2"/></svg> ,
      title: "Blog",
      description: "Insights, tutorials, and announcements.",
      href: "/blog",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372z"/><path fill="currentColor" fillOpacity=".15" d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372s372-166.6 372-372s-166.6-372-372-372zm0 632c-22.1 0-40-17.9-40-40s17.9-40 40-40s40 17.9 40 40s-17.9 40-40 40zm62.9-219.5a48.3 48.3 0 0 0-30.9 44.8V620c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8v-21.5c0-23.1 6.7-45.9 19.9-64.9c12.9-18.6 30.9-32.8 52.1-40.9c34-13.1 56-41.6 56-72.7c0-44.1-43.1-80-96-80s-96 35.9-96 80v7.6c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V420c0-39.3 17.2-76 48.4-103.3C430.4 290.4 470 276 512 276s81.6 14.5 111.6 40.7C654.8 344 672 380.7 672 420c0 57.8-38.1 109.8-97.1 132.5z"/><path fill="currentColor" d="M472 732a40 40 0 1 0 80 0a40 40 0 1 0-80 0zm151.6-415.3C593.6 290.5 554 276 512 276s-81.6 14.4-111.6 40.7C369.2 344 352 380.7 352 420v7.6c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V420c0-44.1 43.1-80 96-80s96 35.9 96 80c0 31.1-22 59.6-56 72.7c-21.2 8.1-39.2 22.3-52.1 40.9c-13.2 19-19.9 41.8-19.9 64.9V620c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8v-22.7a48.3 48.3 0 0 1 30.9-44.8c59-22.7 97.1-74.7 97.1-132.5c0-39.3-17.2-76-48.4-103.3z"/></svg>,
      title: "FAQ",
      description: "Find answers to your questions.",
      href: "/faq",
    },
  ]

  const legalBottomCards = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M3 10c0-3.771 0-5.657 1.172-6.828C5.343 2 7.229 2 11 2h2c3.771 0 5.657 0 6.828 1.172C21 4.343 21 6.229 21 10v4c0 3.771 0 5.657-1.172 6.828C18.657 22 16.771 22 13 22h-2c-3.771 0-5.657 0-6.828-1.172C3 19.657 3 17.771 3 14v-4Z" opacity=".5"/><path d="M16.519 16.501c.175-.136.334-.295.651-.612l3.957-3.958c.096-.095.052-.26-.075-.305a4.332 4.332 0 0 1-1.644-1.034a4.332 4.332 0 0 1-1.034-1.644c-.045-.127-.21-.171-.305-.075L14.11 12.83c-.317.317-.476.476-.612.651c-.161.207-.3.43-.412.666c-.095.2-.166.414-.308.84l-.184.55l-.292.875l-.273.82a.584.584 0 0 0 .738.738l.82-.273l.875-.292l.55-.184c.426-.142.64-.212.84-.308c.236-.113.46-.25.666-.412Zm5.847-5.809a2.163 2.163 0 1 0-3.058-3.059l-.127.128a.524.524 0 0 0-.148.465c.02.107.055.265.12.452c.13.375.376.867.839 1.33a3.5 3.5 0 0 0 1.33.839c.188.065.345.1.452.12a.525.525 0 0 0 .465-.148l.127-.127Z"/><path fillRule="evenodd" d="M7.25 9A.75.75 0 0 1 8 8.25h6.5a.75.75 0 0 1 0 1.5H8A.75.75 0 0 1 7.25 9Zm0 4a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75Zm0 4a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75Z" clipRule="evenodd"/></g></svg>,
      title: "Terms of Service",
      description: "Understand how we operate.",
      href: "/terms",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3.19L5 6.3V11c0 4.52 2.98 8.69 7 9.93c4.02-1.23 7-5.41 7-9.93V6.3l-7-3.11zM13 17h-2v-6h2v6zm0-8h-2V7h2v2z" opacity=".3"/><path fill="currentColor" d="m12 3.19l7 3.11V11c0 4.52-2.98 8.69-7 9.93c-4.02-1.24-7-5.41-7-9.93V6.3l7-3.11M12 1L3 5v6c0 5.55 3.84 10.74 9 12c5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v2h-2V7zm0 4h2v6h-2v-6z"/></svg> ,
      title: "Privacy Policy",
      description: "How we protect your data.",
      href: "/privacy",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><g fill="currentColor"><path d="M3 10c0-3.771 0-5.657 1.172-6.828C5.343 2 7.229 2 11 2h2c3.771 0 5.657 0 6.828 1.172C21 4.343 21 6.229 21 10v4c0 3.771 0 5.657-1.172 6.828C18.657 22 16.771 22 13 22h-2c-3.771 0-5.657 0-6.828-1.172C3 19.657 3 17.771 3 14v-4Z" opacity=".5"/><path fillRule="evenodd" d="M7.25 10A.75.75 0 0 1 8 9.25h8a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75Zm0 4a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1-.75-.75Z" clipRule="evenodd"/></g></svg>,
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
    <header className="w-full top-0 z-50 lg:fixed lg:items-center px-4 lg:px-8 py-0 mt-4">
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
                  {legalLargeCards.map((card, index) => (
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


    

    
