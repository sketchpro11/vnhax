"use client";

import {
  type MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { type PropsWithChildren, useRef, useState } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Plus } from "lucide-react";

export type DockItemData = {
  id: string;
  name: string;
  icon: React.ReactNode;
};

type DockProps = {
  items: DockItemData[];
};

export function Dock({ items }: DockProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return <DesktopDock items={items} />;
  }

  return <MobileDock items={items} />;
}

function DesktopDock({ items }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <TooltipProvider>
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50">
        <motion.div
          onMouseMove={(e) => mouseX.set(e.pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="pointer-events-auto mx-auto flex h-16 items-end gap-3 rounded-2xl bg-white/10 px-4 pb-3 backdrop-blur-md dark:bg-black/10"
        >
          {items.map((item) => (
            <DockItem key={item.id} mouseX={mouseX} item={item} />
          ))}
        </motion.div>
      </div>
    </TooltipProvider>
  );
}

function MobileDock({ items }: DockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const FAN_DISTANCE = 100;
  const SPREAD_ANGLE = 60; // Spread in degrees

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {items.map((item, index) => {
          const angle = -90 - (SPREAD_ANGLE / (items.length - 1)) * index;
          return (
            <motion.div
              key={item.id}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translateX(${FAN_DISTANCE}px) rotate(${-angle}deg)`,
                transition: "all 0.3s ease",
                opacity: isOpen ? 1 : 0,
                transformOrigin: "bottom left",
                x: isOpen ? 0 : FAN_DISTANCE,
                scale: isOpen ? 1 : 0.5,
              }}
              animate={{
                x: isOpen ? -FAN_DISTANCE : 0,
                opacity: isOpen ? 1 : 0,
                scale: isOpen ? 1 : 0.5,
                transition: {
                  delay: isOpen ? index * 0.05 : (items.length - index) * 0.05,
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                },
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md dark:bg-black/20">
                {item.icon}
              </div>
            </motion.div>
          );
        })}
      </div>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        animate={{ rotate: isOpen ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <Plus className="h-6 w-6" />
      </motion.button>
    </div>
  );
}

function DockItem({
  item,
  mouseX,
}: {
  item: DockItemData;
  mouseX: MotionValue;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-100, 0, 100], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          ref={ref}
          style={{ width }}
          className="flex aspect-square cursor-pointer items-center justify-center rounded-full bg-white/20 dark:bg-black/20"
        >
          {item.icon}
        </motion.div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{item.name}</p>
      </TooltipContent>
    </Tooltip>
  );
}
