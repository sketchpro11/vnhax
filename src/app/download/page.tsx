
'use client';
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Download,
  Filter,
  Grid,
  List,
  ChevronDown,
  Info,
  Clock,
  HardDrive,
  Cpu,
  ShieldCheck,
  Zap,
  Box,
  Layout,
  Smartphone,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Monitor,
  Gamepad,
  Wrench,
  Terminal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import HomeHeader from "../header";
import { NewsletterSection } from "@/components/ui/newsletter-section";
import { Footer } from "@/components/ui/footer-section";


// --- Mock Data ---
type DownloadItem = {
  id: string;
  title: string;
  description: string;
  version: string;
  size: string;
  updatedAt: string;
  category: "Driver" | "Tool" | "Software" | "Firmware";
  os: "Windows" | "Mac" | "Linux" | "All";
  downloads: number;
  featured?: boolean;
  status: "active" | "beta" | "deprecated";
  icon: React.ElementType;
};

// EXACTLY 14 ITEMS AS REQUESTED
const MOCK_DATA: DownloadItem[] = [
  {
    id: "1",
    title: "VNHAX CMD 4.1",
    description: "Advanced command line bypass tool for system diagnostics and optimization.",
    version: "4.1.0",
    size: "12.5 MB",
    updatedAt: "2024-03-15",
    category: "Tool",
    os: "Windows",
    downloads: 12500,
    status: "active",
    icon: Terminal,
  },
  {
    id: "2",
    title: "VNHAX IMGUI 4.1",
    description: "Graphic interface overlay for enhanced visual debugging and real-time metrics.",
    version: "4.1.2",
    size: "24.8 MB",
    updatedAt: "2024-03-10",
    category: "Software",
    os: "Windows",
    downloads: 8900,
    status: "active",
    icon: Layout,
  },
  {
    id: "3",
    title: "SETUP BYPASS",
    description: "Essential setup configuration and bypass utility for optimal environment preparation.",
    version: "1.0.5",
    size: "5.2 MB",
    updatedAt: "2024-02-28",
    category: "Tool",
    os: "Windows",
    downloads: 45000,
    status: "active",
    icon: Wrench,
  },
  {
    id: "4",
    title: "GAMELOOP 32 BIT",
    description: "Optimized 32-bit Android emulator for high-performance mobile gaming on PC.",
    version: "7.1.2",
    size: "450 MB",
    updatedAt: "2024-01-15",
    category: "Software",
    os: "Windows",
    downloads: 32000,
    status: "active",
    icon: Gamepad,
  },
  {
    id: "5",
    title: "ULTRA VIEWER V6.6",
    description: "Remote desktop support software for quick troubleshooting and assistance.",
    version: "6.6.12",
    size: "18 MB",
    updatedAt: "2024-03-01",
    category: "Software",
    os: "Windows",
    downloads: 5600,
    status: "active",
    icon: Monitor,
  },
  {
    id: "6",
    title: "REVO UNINSTALLER",
    description: "Powerful utility to remove unwanted programs and leftover files completely.",
    version: "5.2.0",
    size: "14 MB",
    updatedAt: "2023-12-10",
    category: "Tool",
    os: "Windows",
    downloads: 9800,
    status: "active",
    icon: Box,
  },
  {
    id: "7",
    title: "VNHAX BYPASS TOOLS",
    description: "Comprehensive suite of bypass tools for advanced system configuration.",
    version: "2.1.0",
    size: "35 MB",
    updatedAt: "2024-02-20",
    category: "Tool",
    os: "Windows",
    downloads: 2100,
    status: "active",
    icon: ShieldCheck,
  },
  {
    id: "8",
    title: "VNHAX GAME DRIVER",
    description: "Specialized driver package ensuring compatibility and stability for gaming.",
    version: "536.21",
    size: "120 MB",
    updatedAt: "2024-03-12",
    category: "Driver",
    os: "Windows",
    downloads: 15600,
    status: "active",
    icon: Cpu,
  },
  {
    id: "9",
    title: "AIO RUNTIME TOOLS",
    description: "All-in-one pack of Visual C++, .NET Framework, and DirectX runtimes.",
    version: "2024.3",
    size: "85 MB",
    updatedAt: "2024-03-18",
    category: "Tool",
    os: "Windows",
    downloads: 67000,
    status: "active",
    icon: Box,
  },
  {
    id: "10",
    title: "DEVICE SPOOFER TOOL",
    description: "Hardware ID masking utility for privacy protection and testing purposes.",
    version: "2.5.0",
    size: "4.5 MB",
    updatedAt: "2024-03-05",
    category: "Tool",
    os: "All",
    downloads: 11200,
    status: "beta",
    icon: Zap,
  },
  {
    id: "11",
    title: "INTERNET SOCKET RESET",
    description: "Quickly reset network sockets and configurations to fix connection issues.",
    version: "1.2.1",
    size: "1.1 MB",
    updatedAt: "2024-01-20",
    category: "Tool",
    os: "Windows",
    downloads: 3400,
    status: "active",
    icon: Globe,
  },
  {
    id: "12",
    title: "PUBG GAME VERSIONS",
    description: "Version manager to easily switch between different game client versions.",
    version: "3.0.0",
    size: "15 MB",
    updatedAt: "2024-03-14",
    category: "Software",
    os: "Windows",
    downloads: 8900,
    status: "active",
    icon: Smartphone,
  },
  {
    id: "13",
    title: "DOWNLOAD WINDOWS 10",
    description: "Official Windows 10 installation media creation tool and ISO downloader.",
    version: "22H2",
    size: "18 MB",
    updatedAt: "2023-11-15",
    category: "Software",
    os: "Windows",
    downloads: 120000,
    status: "active",
    icon: HardDrive,
  },
  {
    id: "14",
    title: "DOWNLOAD WINDOWS 11",
    description: "The latest Windows 11 installation assistant and ISO image downloader.",
    version: "23H2",
    size: "20 MB",
    updatedAt: "2024-02-10",
    category: "Software",
    os: "Windows",
    downloads: 95000,
    status: "active",
    icon: HardDrive,
  },
];

// --- Components ---

const FileIcon = ({ icon: Icon }: { icon: any }) => (
  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary shrink-0 shadow-inner ring-1 ring-white/10 dark:ring-white/5">
    <Icon className="w-6 h-6" />
  </div>
);

// --- Main Page ---

export default function DownloadPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedOS, setSelectedOS] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "downloads" | "name">("newest");
  const [selectedItem, setSelectedItem] = useState<DownloadItem | null>(null);
  const [isDownloading, setIsDownloading] = useState<string | null>(null);
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  // Filter & Sort Logic
  const filteredData = useMemo(() => {
    return MOCK_DATA.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
      const matchesOS = selectedOS ? item.os === selectedOS : true;
      return matchesSearch && matchesCategory && matchesOS;
    }).sort((a, b) => {
      if (sortBy === "newest") return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      if (sortBy === "downloads") return b.downloads - a.downloads;
      if (sortBy === "name") return a.title.localeCompare(b.title);
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedOS, sortBy]);

  const handleDownload = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setIsDownloading(id);
    setTimeout(() => {
      setIsDownloading(null);
      toast({
        title: "Download Started",
        description: "Your file is being prepared for download.",
      });
    }, 2000);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText("123");
    setHasCopied(true);
    toast({
      title: "Copied!",
      description: "Password '123' copied to clipboard.",
    });
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 overflow-x-hidden relative">
        <HomeHeader />
        
        {/* Dynamic Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] opacity-60 dark:opacity-20 animate-pulse-slow" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] opacity-60 dark:opacity-20 animate-pulse-slow delay-1000" />
        </div>

        <div className="relative pt-16 sm:pt-32">
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
            
            {/* Header Section */}
            <header className="flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center mb-16">
                <div className="max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground mb-4 drop-shadow-sm">
                    Drivers & Tools <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">Hub</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                    Securely download the latest drivers, bypass tools, and system utilities. 
                    Verified for performance and safety.
                    </p>
                </motion.div>
                </div>

                {/* WinRAR Password Block - Fully Responsive */}
                <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full lg:w-auto shrink-0"
                >
                <div className="relative overflow-hidden group rounded-2xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-xl shadow-lg p-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent pointer-events-none" />
                    <div className="relative flex flex-col sm:flex-row items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-3">
                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1 sm:gap-0">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">WinRAR Password</span>
                        <span className="font-mono text-xl sm:text-2xl font-bold tracking-widest text-foreground">123</span>
                    </div>
                    
                    <div className="w-full sm:w-px h-px sm:h-8 bg-border/50" />
                    
                    <Button 
                        size="sm" 
                        variant="secondary" 
                        className="w-full sm:w-auto rounded-xl hover:bg-white/50 dark:hover:bg-white/10 active:scale-95 transition-all gap-2 h-9 sm:h-10 font-medium"
                        onClick={copyPassword}
                    >
                        {hasCopied ? (
                            <>
                                <Check className="w-4 h-4 text-emerald-500" />
                                <span className="text-emerald-500">Copied</span>
                            </>
                        ) : (
                            <>
                                <Copy className="w-4 h-4" />
                                <span>Copy</span>
                            </>
                        )}
                    </Button>
                    </div>
                </div>
                </motion.div>
            </header>

            {/* Toolbar - Glass UI */}
            <motion.div
                className="sticky top-20 z-40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-lg shadow-black/5 rounded-2xl p-3 flex flex-col md:flex-row items-center gap-3 ring-1 ring-black/5 dark:ring-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <div className="relative flex-1 w-full md:w-auto group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                    placeholder="Search tools..."
                    className="pl-10 bg-transparent border-transparent hover:bg-black/5 dark:hover:bg-white/5 focus:bg-black/5 dark:focus:bg-white/5 focus-visible:ring-0 h-11 rounded-xl transition-all placeholder:text-muted-foreground/70"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search tools"
                />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 hide-scrollbar pl-2 md:pl-0">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="rounded-xl h-11 border border-transparent hover:border-black/5 dark:hover:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 gap-2 px-4">
                        <Filter className="w-4 h-4 text-muted-foreground" />
                        {selectedCategory || "Category"}
                        <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-white/20 dark:border-white/10">
                    <DropdownMenuItem onClick={() => setSelectedCategory(null)}>All Categories</DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-border/50" />
                    {["Driver", "Tool", "Software", "Firmware"].map((cat) => (
                        <DropdownMenuItem key={cat} onClick={() => setSelectedCategory(cat)}>
                        {cat}
                        </DropdownMenuItem>
                    ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="rounded-xl h-11 border border-transparent hover:border-black/5 dark:hover:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 gap-2 px-4">
                        {sortBy === "newest" ? "Newest" : sortBy === "downloads" ? "Popular" : "Name"}
                        <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-white/20 dark:border-white/10">
                    <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest First</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("downloads")}>Most Popular</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSortBy("name")}>Name (A-Z)</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="w-px h-6 bg-border/50 mx-2" />

                <div className="flex items-center bg-black/5 dark:bg-white/5 rounded-xl p-1.5">
                    <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                        onClick={() => setViewMode("grid")}
                        className={`p-2 rounded-lg transition-all ${
                            viewMode === "grid" ? "bg-white dark:bg-slate-800 shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                        aria-label="Grid view"
                        >
                        <Grid className="w-4 h-4" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>Grid View</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                    <TooltipTrigger asChild>
                        <button
                        onClick={() => setViewMode("list")}
                        className={`p-2 rounded-lg transition-all ${
                            viewMode === "list" ? "bg-white dark:bg-slate-800 shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                        }`}
                        aria-label="List view"
                        >
                        <List className="w-4 h-4" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent>List View</TooltipContent>
                    </Tooltip>
                </div>
                </div>
            </motion.div>

            {/* Content Area */}
            <div className="mt-8">
                {filteredData.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                >
                    <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-6 ring-1 ring-border/50">
                    <Search className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No results found</h3>
                    <p className="text-muted-foreground max-w-sm">
                    We couldn't find any tools matching "{searchQuery}". Try adjusting your filters.
                    </p>
                    <Button
                    variant="link"
                    onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory(null);
                        setSelectedOS(null);
                    }}
                    className="mt-4 text-primary"
                    >
                    Clear all filters
                    </Button>
                </motion.div>
                ) : (
                <div
                    className={
                    viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                        : "flex flex-col gap-4"
                    }
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                    {filteredData.map((item) => (
                        <motion.article
                        key={item.id}
                        layout="position"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className={`
                            group relative 
                            bg-white/60 dark:bg-slate-900/40 
                            backdrop-blur-xl 
                            border border-white/40 dark:border-white/10 
                            shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
                            rounded-2xl transition-all duration-300 overflow-hidden
                            hover:-translate-y-1
                            ${viewMode === "list" 
                            ? "flex flex-col sm:flex-row items-center p-4 gap-4" 
                            : "flex flex-col p-6 h-full"
                            }
                        `}
                        onClick={() => setSelectedItem(item)}
                        >
                        {/* Glass Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        {/* Card Header / Icon & Text */}
                        <div className={`flex items-start gap-4 w-full ${viewMode === "list" ? "sm:w-auto flex-1 items-center" : "mb-4"}`}>
                            <FileIcon icon={item.icon} />
                            <div className="min-w-0 flex-1 relative z-10">
                            <h3 className="font-display font-semibold text-lg text-foreground w-full leading-tight mb-1 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <p className={`text-sm text-muted-foreground leading-relaxed ${viewMode === 'grid' ? '' : 'line-clamp-2'}`}>
                                {item.description}
                            </p>
                            </div>
                        </div>

                        {/* Actions Area */}
                        <div className={`relative z-10 w-full ${viewMode === "list" ? "sm:w-auto sm:shrink-0 mt-4 sm:mt-0" : "mt-auto pt-6"}`}>
                            <div className={`flex items-center gap-2 ${viewMode === 'list' ? 'justify-end' : ''}`}>
                                {viewMode === "list" && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-xl shrink-0 text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                    onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedItem(item);
                                    }}
                                    aria-label="More details"
                                >
                                    <Info className="w-4 h-4" />
                                </Button>
                                )}
                                <Button
                                className={`${viewMode === 'list' ? 'w-full sm:w-[140px]' : 'flex-1'} rounded-xl font-medium shadow-none bg-primary/90 hover:bg-primary text-white hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 relative overflow-hidden group/btn`}
                                onClick={(e) => handleDownload(e, item.id)}
                                disabled={isDownloading === item.id}
                                aria-label={`Download ${item.title}`}
                                >
                                {isDownloading === item.id ? (
                                    <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                    >
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                                    </motion.div>
                                ) : (
                                    <>
                                    <div className="flex items-center justify-center transition-transform duration-300 group-hover/btn:-translate-y-8 group-active/btn:-translate-y-8">
                                        <Download className="w-4 h-4 mr-2" />
                                        Download
                                    </div>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center translate-y-8 transition-transform duration-300 group-hover/btn:translate-y-0 group-active/btn:translate-y-0 text-xs font-mono">
                                        <span>v{item.version}</span>
                                        <span className="opacity-70">{item.size}</span>
                                    </div>
                                    </>
                                )}
                                </Button>
                                {viewMode === "grid" && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-xl shrink-0 text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                    onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedItem(item);
                                    }}
                                    aria-label="More details"
                                >
                                    <Info className="w-4 h-4" />
                                </Button>
                                )}
                            </div>
                        </div>
                        </motion.article>
                    ))}
                    </AnimatePresence>
                </div>
                )}
            </div>
            <div className="mt-16">
              <NewsletterSection />
            </div>
            </main>
            <Footer />
        </div>

        {/* Details Dialog - Glassy */}
        <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
          <DialogContent className="sm:max-w-[500px] rounded-2xl p-0 overflow-hidden gap-0 border-white/20 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl shadow-2xl">
            {selectedItem && (
              <>
                <div className="p-6 bg-gradient-to-b from-white/50 to-transparent border-b border-border/50">
                  <div className="flex items-start gap-4">
                    <FileIcon icon={selectedItem.icon} />
                    <div>
                      <DialogTitle className="text-xl font-display">{selectedItem.title}</DialogTitle>
                      <DialogDescription className="mt-1.5 text-base">
                        {selectedItem.description}
                      </DialogDescription>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5">
                      <span className="text-xs text-muted-foreground block mb-1">Version</span>
                      <span className="font-medium font-mono text-sm">{selectedItem.version}</span>
                    </div>
                    <div className="bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5">
                      <span className="text-xs text-muted-foreground block mb-1">File Size</span>
                      <span className="font-medium font-mono text-sm">{selectedItem.size}</span>
                    </div>
                    <div className="bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5">
                      <span className="text-xs text-muted-foreground block mb-1">Last Updated</span>
                      <span className="font-medium font-mono text-sm">{selectedItem.updatedAt}</span>
                    </div>
                    <div className="bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/5">
                      <span className="text-xs text-muted-foreground block mb-1">Downloads</span>
                      <span className="font-medium font-mono text-sm">{selectedItem.downloads.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-3">Changelog</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        Improved stability on Windows 11
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        Fixed memory leak in background process
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        Updated signature database
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-2">
                  <Button 
                    className="w-full h-11 text-base rounded-xl shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90" 
                    onClick={(e) => handleDownload(e, selectedItem.id)}
                  >
                      <Download className="w-4 h-4 mr-2" />
                      Download Now
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}

    

    