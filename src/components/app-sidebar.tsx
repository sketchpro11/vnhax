
'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code,
  FileText,
  GraduationCap,
  LayoutGrid,
  MessageSquare,
  Bell,
  ShieldQuestion,
  Plus,
  ChevronUp,
  GanttChart,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { UserProfile } from '@/components/user-profile';

const navItems = [
  { href: "/products", label: "Products", icon: LayoutGrid },
  { href: "/courses", label: "Courses", icon: GraduationCap, badge: 3 },
  { href: "/chat", label: "Chat", icon: MessageSquare, avatars: true },
  { href: "/free-tools", label: "Free Tools", icon: Code },
  { 
    href: "/legal", 
    label: "Legal", 
    icon: FileText,
    isCollapsible: true,
    subItems: [
        { href: '/legal/about', label: 'About Us'},
        { href: '/legal/contact', label: 'Contact Us'},
        { href: '/legal/privacy', label: 'Privacy Policy'},
        { href: '/legal/disclaimer', label: 'Disclaimer'},
    ]
  },
  { href: "/components", label: "Components", icon: GanttChart },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: 8 },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [legalOpen, setLegalOpen] = useState(true);

  return (
    <div className="flex flex-col h-full bg-[#111111] text-neutral-300 p-4">
      <UserProfile />

      <nav className="flex-grow mt-8">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              {item.isCollapsible ? (
                <>
                  <button onClick={() => setLegalOpen(!legalOpen)} className="w-full">
                    <div className={cn("flex items-center justify-between p-2 rounded-lg transition-colors", 
                        (pathname.startsWith(item.href) || legalOpen) ? "bg-neutral-800 text-white" : "hover:bg-neutral-800/50"
                    )}>
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronUp className={cn("w-5 h-5 transition-transform", !legalOpen && "rotate-180")} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {legalOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-5 mt-1 pl-3 border-l border-neutral-700"
                      >
                        {item.subItems?.map(subItem => (
                           <li key={subItem.href}>
                            <Link href={subItem.href}>
                               <div className={cn("flex items-center justify-between p-2 my-1 rounded-lg transition-colors",
                                pathname === subItem.href ? "bg-neutral-700 text-white" : "hover:bg-neutral-800/50"
                               )}>
                                <span className="text-sm font-medium">{subItem.label}</span>
                                {pathname === subItem.href && <ChevronRight className="w-5 h-5" />}
                               </div>
                            </Link>
                           </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href={item.href}>
                  <div className={cn("flex items-center justify-between p-2 rounded-lg transition-colors",
                    pathname === item.href ? "bg-neutral-800 text-white" : "hover:bg-neutral-800/50"
                  )}>
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                       {item.avatars && (
                        <div className="flex items-center -space-x-2">
                           <Image src="https://i.pravatar.cc/24?img=1" width={24} height={24} alt="avatar" className="rounded-full border-2 border-[#111111]" />
                           <Image src="https://i.pravatar.cc/24?img=2" width={24} height={24} alt="avatar" className="rounded-full border-2 border-[#111111]" />
                           <Image src="https://i.pravatar.cc/24?img=3" width={24} height={24} alt="avatar" className="rounded-full border-2 border-[#111111]" />
                        </div>
                       )}
                    </div>
                    {item.badge && (
                      <div className="px-2 py-0.5 bg-yellow-500 text-black text-xs font-bold rounded-md">
                        {item.badge}
                      </div>
                    )}
                  </div>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-neutral-800 my-4"></div>

      <div className="p-4 bg-[#1C1C1C] border border-dashed border-neutral-700 rounded-xl flex flex-col items-center text-center">
         <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mb-2">
            <Plus className="w-6 h-6 text-white"/>
         </button>
         <p className="font-semibold text-white">Upload new class</p>
         <p className="text-xs text-neutral-400">Drag and drop</p>
      </div>
    </div>
  );
}
