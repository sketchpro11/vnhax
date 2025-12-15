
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

const AboutUsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" {...props}>
        <path fill="currentColor" d="M12 13c2.396 0 4.575.694 6.178 1.671c.8.49 1.484 1.065 1.978 1.69c.486.616.844 1.352.844 2.139c0 .845-.411 1.511-1.003 1.986c-.56.45-1.299.748-2.084.956c-1.578.417-3.684.558-5.913.558s-4.335-.14-5.913-.558c-.785-.208-1.524-.506-2.084-.956C3.41 20.01 3 19.345 3 18.5c0-.787.358-1.523.844-2.139c.494-.625 1.177-1.2 1.978-1.69C7.425 13.694 9.605 13 12 13" />
        <path fill="currentColor" d="M12 2c3.849 0 6.255 4.167 4.33 7.5A5 5 0 0 1 12 12c-3.849 0-6.255-4.167-4.33-7.5A5 5 0 0 1 12 2" opacity=".3" />
    </svg>
);
const ContactUsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" {...props}>
        <g fill="currentColor">
            <path d="M24 5a3 3 0 1 1-6 0a3 3 0 0 1 6 0Zm-6.766 2.464l-1.537 1.28c-1.026.856-1.738 1.447-2.34 1.834c-.582.375-.977.5-1.357.5s-.774-.125-1.357-.5c-.601-.386-1.314-.978-2.34-1.834L5.928 6.765a.825.825 0 0 0-1.056 1.268l2.416 2.014c.975.812 1.765 1.47 2.463 1.92c.726.466 1.434.762 2.25.762c.814 0 1.522-.296 2.248-.763c.698-.448 1.488-1.107 2.463-1.92l1.666-1.388a4.524 4.524 0 0 1-1.144-1.194Z" />
            <path d="M18.454 6.587a.825.825 0 0 1 .958.959a3.015 3.015 0 0 1-.958-.959Z" />
            <path d="M16.958 3.021C16.156 3 15.244 3 14.2 3H9.8C5.652 3 3.577 3 2.289 4.318C1 5.636 1 7.758 1 12c0 4.243 0 6.364 1.289 7.682C3.577 21 5.652 21 9.8 21h4.4c4.148 0 6.223 0 7.511-1.318C23 18.364 23 16.242 23 12c0-1.067 0-2-.02-2.82a4.4 4.4 0 0 1-1.98.468c-2.485 0-4.5-2.06-4.5-4.603c0-.726.165-1.413.458-2.024Z" opacity=".5" />
        </g>
    </svg>
);
const SitemapIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
        <g fill="none">
            <path fill="currentColor" d="M23 2.434v2.87c0 .792-1.07 1.435-2.391 1.435s-2.392-.642-2.392-1.435v-2.87" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M23 2.434v2.87c0 .792-1.07 1.435-2.391 1.435s-2.392-.642-2.392-1.435v-2.87" />
            <path fill="currentColor" d="M5.783 2.434v2.87c0 .792-1.07 1.435-2.392 1.435C2.071 6.739 1 6.097 1 5.304v-2.87" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.783 2.434v2.87c0 .792-1.07 1.435-2.392 1.435C2.071 6.739 1 6.097 1 5.304v-2.87" />
            <path fill="currentColor" d="M23 18.695v2.87c0 .792-1.07 1.434-2.391 1.434s-2.392-.642-2.392-1.434v-2.87" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M23 18.695v2.87c0 .792-1.07 1.434-2.391 1.434s-2.392-.642-2.392-1.434v-2.87" />
            <path fill="currentColor" d="M5.783 18.695v2.87c0 .792-1.07 1.434-2.392 1.434C2.071 23 1 22.359 1 21.565v-2.87" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M5.783 18.695v2.87c0 .792-1.07 1.434-2.392 1.434C2.071 23 1 22.359 1 21.565v-2.87" />
            <path fill="#b2b2b2" d="M6.74 8.173v7.653c0 1.32 2.355 2.39 5.26 2.39s5.261-1.07 5.261-2.39V8.173z" />
            <path fill="#e3e3e3" d="M12 8.173H6.74v7.653c0 1.32 2.355 2.39 5.26 2.39z" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M6.74 8.173v7.653c0 1.32 2.355 2.39 5.26 2.39s5.261-1.07 5.261-2.39V8.173" />
            <path fill="gray" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M12 10.566c2.906 0 5.261-1.07 5.261-2.392c0-1.32-2.355-2.39-5.26-2.39c-2.906 0-5.262 1.07-5.262 2.39S9.095 10.566 12 10.566m8.609-6.696c1.32 0 2.39-.642 2.39-1.435C23 1.643 21.93 1 20.61 1s-2.392.643-2.392 1.435s1.07 1.435 2.392 1.435m-17.219 0c1.321 0 2.392-.642 2.392-1.435C5.783 1.643 4.712 1 3.39 1S1 1.643 1 2.435S2.07 3.87 3.391 3.87m17.218 16.26c1.32 0 2.39-.641 2.39-1.434s-1.07-1.435-2.39-1.435s-2.392.643-2.392 1.435s1.07 1.435 2.392 1.435M3.391 20.13c1.321 0 2.392-.641 2.392-1.434s-1.071-1.435-2.392-1.435S1 17.904 1 18.696s1.07 1.435 2.391 1.435" />
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" d="M17.261 12c0 1.32-2.356 2.39-5.26 2.39c-2.906 0-5.262-1.069-5.262-2.39M5.6 5.857l1.475 1.475M18.4 5.857l-1.475 1.475M5.644 18.214l1.483-1.484m11.229 1.484l-1.484-1.484" />
        </g>
    </svg>
);

const BlogIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
        <g fill="none">
            <path fill="currentColor" fillOpacity=".25" d="M5 10c0-1.87 0-2.804.402-3.5A3 3 0 0 1 6.5 5.402C7.196 5 8.13 5 10 5h4c1.87 0 2.804 0 3.5.402A3 3 0 0 1 18.598 6.5C19 7.196 19 8.13 19 10z" />
            <rect width="14" height="14" x="5" y="5" stroke="currentColor" strokeWidth="1.2" rx="3" />
            <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" d="M5 10h14" />
        </g>
    </svg>
);
const FaqIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...props}>
        <g fill="currentColor">
            <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2s10 4.477 10 10Z" opacity=".5" />
            <path d="M12 7.75c-.621 0-1.125.504-1.125 1.125a.75.75 0 0 1-1.5 0a2.625 2.625 0 1 1 4.508 1.829c-.092.095-.18.183-.264.267a6.666 6.666 0 0 0-.571.617c-.22.282-.298.489-.298.662V13a.75.75 0 0 1-1.5 0v-.75c0-.655.305-1.186.614-1.583c.229-.294.516-.58.75-.814c.07-.07.136-.135.193-.194A1.125 1.125 0 0 0 12 7.75ZM12 17a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z" />
        </g>
    </svg>
);
const TermsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...props}>
        <g fill="currentColor">
            <path d="M12 20.028V18H8v2.028c0 .277 0 .416-.095.472c-.095.056-.224-.006-.484-.13l1.242-.593c.088-.042.132-.063.179-.063c.047 0 .091.02.179.063l1.242.593c.26.124.39.186.484.13c.095-.056.095-.195.095-.472Z" opacity=".5" />
            <path d="M8 18h-.574c-1.084 0-1.462.006-1.753.068c-.513.11-.96.347-1.285.667c-.11.108-.164.161-.291.505c-.127.343-.107.489-.066.78l.022.15c.11.653.31.998.616 1.244c.307.246.737.407 1.55.494c.837.09 1.946.092 3.536.092h4.43c1.59 0 2.7-.001 3.536-.092c.813-.087 1.243-.248 1.55-.494c.306-.246.506-.591.616-1.243c.091-.548.11-1.241.113-2.171h-8v2.028c0 .277 0 .416-.095.472c-.095.056-.224-.006-.484-.13l-1.242-.593c-.088-.042-.132-.063-.179-.063c-.047 0-.091.02-.179.063l-1.242.593c-.26.124-.39.186-.484.13C8 20.444 8 20.305 8 20.028V18Z" />
            <path d="M4.727 2.733c.306-.308.734-.508 1.544-.618C7.105 2.002 8.209 2 9.793 2h4.414c1.584 0 2.688.002 3.522.115c.81.11 1.238.31 1.544.618c.305.308.504.74.613 1.557c.112.84.114 1.955.114 3.552V18H7.426c-1.084 0-1.462.006-1.753.068c-.513.11-.96.347-1.285.667c-.11.108-.164.161-.291.505A1.273 1.273 0 0 0 4 19.7V7.842c0-1.597.002-2.711.114-3.552c.109-.816.308-1.249.613-1.557Z" opacity=".5" />
            <path d="M7.25 7A.75.75 0 0 1 8 6.25h8a.75.75 0 0 1 0 1.5H8A.75.75 0 0 1 7.25 7ZM8 9.75a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5H8Z" />
        </g>
    </svg>
);
const PrivacyIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...props}>
        <g fill="currentColor">
            <path d="M3 10.417c0-3.198 0-4.797.378-5.335c.377-.537 1.88-1.052 4.887-2.081l.573-.196C10.405 2.268 11.188 2 12 2c.811 0 1.595.268 3.162.805l.573.196c3.007 1.029 4.51 1.544 4.887 2.081C21 5.62 21 7.22 21 10.417v1.574c0 5.638-4.239 8.375-6.899 9.536C13.38 21.842 13.02 22 12 22s-1.38-.158-2.101-.473C7.239 20.365 3 17.63 3 11.991v-1.574Z" opacity=".5" />
            <path d="M12 7.25a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0V8a.75.75 0 0 1 .75-.75ZM12 16a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z" />
        </g>
    </svg>
);
const DisclaimerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...props}>
        <path fill="currentColor" fillRule="evenodd" d="M6 2a2 2 0 0 0-2 2v1a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v2a1 1 0 1 0 0 2v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" opacity=".3" />
        <path fill="currentColor" fillRule="evenodd" d="M8.5 6A1.5 1.5 0 0 0 7 7.5v1A1.5 1.5 0 0 0 8.5 10h7A1.5 1.5 0 0 0 17 8.5v-1A1.5 1.5 0 0 0 15.5 6z" />
    </svg>
);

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
      icon: <AboutUsIcon />,
      title: "About Us",
      description: "Learn more about our story and team",
      href: "/about",
    },
    {
      icon: <ContactUsIcon />,
      title: "Contact Us",
      description: "Get in touch with our team for support.",
      href: "/contact",
    },
  ]

  const legalRightCards = [
    {
      icon: <SitemapIcon />,
      title: "Sitemap",
      description: "Explore our site for SEO and crawling.",
      href: "/sitemap",
    },
    {
      icon: <BlogIcon />,
      title: "Blog",
      description: "Insights, tutorials, and announcements.",
      href: "/blog",
    },
    {
      icon: <FaqIcon />,
      title: "FAQ",
      description: "Find answers to your questions.",
      href: "/faq",
    },
  ]

  const legalBottomCards = [
    {
      icon: <TermsIcon />,
      title: "Terms of Service",
      description: "Understand how we operate.",
      href: "/terms",
    },
    {
      icon: <PrivacyIcon />,
      title: "Privacy Policy",
      description: "How we protect your data.",
      href: "/privacy",
    },
    {
      icon: <DisclaimerIcon />,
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
                             "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-custom-f8f9fa"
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
                            "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-custom-f8f9fa"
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
                        "dark:text-primary dark:border dark:border-blue-950 text-primary dark:bg-neutral-900 bg-custom-f8f9fa"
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
                        <Card className="dark:bg-[#09090B] dark:border-[#F9FAFB]/10 hover:bg-accent transition-colors h-full border-transparent hover:border-border relative overflow-hidden group hover:shadow-lg bg-white backdrop-blur-sm">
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


    

    



    
