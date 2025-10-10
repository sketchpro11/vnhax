'use client';
import React from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Home, Search, Mail, Settings, User, Star, Camera } from 'lucide-react';
import { useRef } from 'react';

const dockItems = [
  { id: 'home', icon: <Home className="h-full w-full" />, label: 'Home' },
  { id: 'search', icon: <Search className="h-full w-full" />, label: 'Search' },
  { id: 'mail', icon: <Mail className="h-full w-full" />, label: 'Mail' },
  { id: 'camera', icon: <Camera className="h-full w-full" />, label: 'Camera' },
  { id: 'favorites', icon: <Star className="h-full w-full" />, label: 'Favorites' },
  { id: 'profile', icon: <User className="h-full w-full" />, label: 'Profile' },
  { id: 'settings', icon: <Settings className="h-full w-full" />, label: 'Settings' },
];

const MinimalistDock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="relative">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-end h-16 gap-3 px-4 pb-3 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl"
      >
        {dockItems.map((item) => (
          <DockItem key={item.id} mouseX={mouseX} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

interface DockItemProps {
  mouseX: ReturnType<typeof useMotionValue>;
  item: {
    id: string;
    icon: React.ReactNode;
    label: string;
  };
}

const DockItem: React.FC<DockItemProps> = ({ mouseX, item }) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-100, 0, 100], [44, 80, 44]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const iconScaleSync = useTransform(distance, [-100, 0, 100], [1, 1.8, 1]);
  const iconScale = useSpring(iconScaleSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <div className="relative group">
      <motion.div
        ref={ref}
        style={{ width }}
        className="aspect-square flex items-center justify-center rounded-full bg-white/5 cursor-pointer"
      >
        <motion.div
          style={{ scale: iconScale }}
          className="w-5 h-5 text-white/80"
        >
          {item.icon}
        </motion.div>
      </motion.div>
      
      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur text-white text-xs font-normal border border-white/5 transition-opacity duration-200 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-sm">
        {item.label}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-2 bg-black/70 rotate-45 border-r border-b border-white/5"></div>
        </div>
      </div>
    </div>
  );
};


export default MinimalistDock;
