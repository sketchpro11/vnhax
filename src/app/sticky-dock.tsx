"use client";

import {
  Home,
  Download,
  Box,
  Handshake,
  FileClock,
  CircleHelp,
  FileWarning,
} from "lucide-react";
import { Dock, type DockItemData } from "@/components/ui/dock";

export default function StickyDock() {
  const items: DockItemData[] = [
    {
      id: "home",
      name: "Home",
      icon: <Home className="h-6 w-6 text-foreground" />,
    },
    {
      id: "products",
      name: "Products",
      icon: <Download className="h-6 w-6 text-foreground" />,
    },
    {
      id: "components",
      name: "Components",
      icon: <Box className="h-6 w-6 text-foreground" />,
    },
    {
      id: "reseller",
      name: "Reseller",
      icon: <Handshake className="h-6 w-6 text-foreground" />,
    },
    {
      id: "changelog",
      name: "Changelog",
      icon: <FileClock className="h-6 w-6 text-foreground" />,
    },
    {
      id: "help",
      name: "Help Center",
      icon: <CircleHelp className="h-6 w-6 text-foreground" />,
    },
    {
      id: "errors",
      name: "Errors",
      icon: <FileWarning className="h-6 w-6 text-foreground" />,
    },
  ];

  return <Dock items={items} />;
}
