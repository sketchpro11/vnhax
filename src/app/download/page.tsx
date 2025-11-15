
'use client';
import React, { useState, useEffect } from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Play, Terminal, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Box, Wrench, Wifi, FileArchive, Laptop } from 'lucide-react';
import { cn } from '@/lib/utils';
import ShimmerButton from '@/components/ui/shimmer-button';

const tools = [
    { type: 'popup', icon: Terminal, name: 'VNHAX CMD 4.1', popupText: 'Download VNHAX CMD bypass', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
    { type: 'popup', icon: Box, name: 'VNHAX IMGUI 4.1', popupText: 'Download VNHAX IMGUI BYPASS', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
    { type: 'popup', icon: Play, name: 'SETUP BYPASS', popupText: 'Watch setup video for VNHAX Bypass', link: 'https://drive.google.com/file/d/1QL192xqm8s_10Qo3GCIEQQqvw3xMsClE/view?usp=sharing', video: true },
    { type: 'flip', icon: Gamepad, name: 'GAMELOOP 32 BIT', link: 'https://drive.google.com/file/d/1zPd4e56b6SrFOn1H1o-18rldvj3niACB/view' },
    { type: 'flip', icon: Monitor, name: 'ULTRA VIEWER V6.6', link: 'https://drive.google.com/file/d/1HSaQGSzy6WdmX4vCvrYbePPqV30A2lBJ/view' },
    { type: 'flip', icon: Cog, name: 'REVO UNINSTALLER', link: 'https://drive.google.com/file/d/1zN06kSycYIrII3siN9GI8go1OyMkzYwh/view' },
    { type: 'flip', icon: LayoutGrid, name: 'VNHAX BYPASS TOOLS', link: 'https://drive.google.com/file/d/1gfw2qsqHRX-mwLQf9rHGCQKv3IWwByWg/view' },
    { type: 'flip', icon: Cpu, name: 'VNHAX GAME DRIVER', link: 'https://drive.google.com/file/d/1bOQfinhc5yaQoPNgvwms3Qmai8RH4JWd/view' },
    { type: 'flip', icon: Box, name: 'AIO RUNTIME TOOLS', link: 'https://drive.google.com/file/d/1Z8pFh463532z6EITsSvkdOxm9sWVeyon/view' },
    { type: 'flip', icon: Wrench, name: 'DEVICE SPOOFER TOOL', link: 'https://drive.google.com/file/d/1nhJe3q38ngZ5ELa8pymQB-ZiKz10gREe/view' },
    { type: 'flip', icon: Wifi, name: 'INTERNET SOCKET RESET', link: 'https://drive.google.com/file/d/1zrBcD6QS3KxkQhwI3pQ5T_Zv3xfFonDR/view' },
    { type: 'flip', icon: FileArchive, name: 'PUBG GAME VERSIONS', link: 'https://www.mediafire.com/folder/cpk2xe4l5zdpd/PUBG+32BIT+4.1' },
    { type: 'flip', icon: Laptop, name: 'DOWNLOAD WINDOWS 10', link: 'https://www.microsoft.com/en-us/software-download/windows10' },
    { type: 'flip', icon: Laptop, name: 'DOWNLOAD WINDOWS 11', link: 'https://www.microsoft.com/en-us/software-download/windows11' }
];

const ToolCard = ({ tool, index }: { tool: (typeof tools)[0], index: number }) => {
    const Icon = tool.icon;
    const [isDownloading, setIsDownloading] = useState(false);
    const [countdown, setCountdown] = useState<number | null>(null);

    const startDownload = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isDownloading || countdown !== null) return;

        setCountdown(10);
    };

    useEffect(() => {
        if (countdown === null) return;
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setIsDownloading(true);
            setTimeout(() => {
                window.open(tool.link, '_blank');
                setIsDownloading(false);
                setCountdown(null);
            }, 1000);
        }
    }, [countdown, tool.link]);

    const cardVariants = {
        initial: { opacity: 0, y: 50, scale: 0.95 },
        animate: { 
            opacity: 1, y: 0, scale: 1,
            transition: { duration: 0.5, delay: index * 0.05, ease: "easeOut" }
        }
    };

    return (
        <motion.div
            variants={cardVariants}
            className="group relative w-full h-48 rounded-2xl overflow-hidden [transform-style:preserve-3d] transition-all duration-500 hover:[transform:rotateY(5deg)_rotateX(5deg)]"
        >
            {/* Background & Glare */}
            <div className="absolute inset-0 bg-card/60 border border-border backdrop-blur-sm rounded-2xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 left-0 h-1/2 w-full bg-foreground/5 [mask-image:radial-gradient(ellipse_100%_50%_at_50%_0%,#fff,transparent)] opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative h-full flex flex-col justify-between p-5 text-foreground z-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-foreground/5 rounded-xl flex items-center justify-center border border-foreground/10">
                        <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-foreground leading-tight">{tool.name}</h3>
                        {tool.popupText && <p className="text-xs text-muted-foreground leading-tight">{tool.popupText}</p>}
                    </div>
                </div>

                <div className="mt-auto">
                    <ShimmerButton
                        onClick={startDownload}
                        disabled={countdown !== null}
                        className={cn(
                            "w-full h-10 rounded-lg text-foreground font-semibold overflow-hidden transition-all duration-300 flex items-center justify-center",
                            "bg-black/10 dark:bg-black/20 border border-foreground/10 backdrop-blur-sm",
                            "hover:bg-primary/20 hover:border-primary/50",
                            "disabled:bg-muted/50 disabled:border-border disabled:cursor-not-allowed",
                            "disabled:hover:bg-muted/50",
                            "hover-shimmer-button"
                        )}
                    >
                        <AnimatePresence mode="wait">
                            {countdown !== null ? (
                                <motion.div
                                    key="countdown"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2"
                                >
                                    <div className="relative w-5 h-5">
                                        <svg className="w-full h-full" viewBox="0 0 20 20">
                                            <circle className="text-muted-foreground/30" strokeWidth="2" stroke="currentColor" fill="transparent" r="8" cx="10" cy="10" />
                                            <motion.circle
                                                className="text-primary" strokeWidth="2" strokeLinecap="round" stroke="currentColor" fill="transparent" r="8" cx="10" cy="10"
                                                initial={{ strokeDashoffset: 2 * Math.PI * 8 }}
                                                animate={{ strokeDashoffset: (2 * Math.PI * 8) * (1 - (10 - (countdown ?? 0)) / 10) }}
                                                transition={{ duration: 1, ease: 'linear' }}
                                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                                                strokeDasharray={2 * Math.PI * 8}
                                            />
                                        </svg>
                                        <span className="absolute inset-0 flex items-center justify-center text-xs font-mono">{countdown}</span>
                                    </div>
                                    <span className="text-muted-foreground">{isDownloading ? 'Redirecting...' : 'Preparing...'}</span>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="default"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2"
                                >
                                    {tool.video ? <Play className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                                    <span>{tool.video ? "Watch" : "Download"}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </ShimmerButton>
                </div>
            </div>
        </motion.div>
    );
};

const DownloadPageContent = () => {
    const leftTools = tools.slice(0, 7);
    const rightTools = tools.slice(7);

    return (
        <div className="bg-background text-foreground min-h-screen">
            <HomeHeader />
            <div className="relative pt-32 pb-16 px-4">
                {/* Background Gradient */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.1),rgba(255,255,255,0))]"></div>
                
                <motion.h1 
                    className="text-center text-foreground text-4xl lg:text-5xl font-bold mb-4"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Drivers and Tools
                </motion.h1>

                <motion.div 
                    className="text-center mb-12 text-lg text-muted-foreground flex items-center justify-center gap-3"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <span>Winrar Files Password:</span>
                    <div className="flex gap-2">
                        {['1', '2', '3'].map((digit, i) => (
                            <motion.span
                                key={i}
                                className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg font-bold text-primary-foreground shadow-lg"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                            >
                                {digit}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
                
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                    {/* Left Column */}
                    <motion.div 
                        className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
                        initial="initial"
                        animate="animate"
                    >
                        {leftTools.map((tool, i) => (
                            <ToolCard key={`left-${tool.name}-${i}`} tool={tool} index={i} />
                        ))}
                    </motion.div>
                    
                    {/* Divider */}
                    <div className="hidden lg:flex flex-col items-center h-auto self-stretch">
                        <div className="w-px h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent"></div>
                    </div>
                     <div className="block lg:hidden w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent my-8"></div>


                    {/* Right Column */}
                    <motion.div 
                        className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
                        initial="initial"
                        animate="animate"
                    >
                        {rightTools.map((tool, i) => (
                            <ToolCard key={`right-${tool.name}-${i}`} tool={tool} index={i + 7} />
                        ))}
                    </motion.div>
                </div>

            </div>
            <NewsletterSection />
            <Footer />
        </div>
    );
};

export default DownloadPageContent;

    