
'use client';
import React, { useState, useEffect } from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion } from 'framer-motion';
import { Download, Play, Terminal, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Box, Wrench, Wifi, FileArchive, Laptop, Link as LinkIcon, Rocket, Check } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const tools = [
    { type: 'popup', icon: Terminal, name: 'VNHAX CMD 4.1', popupText: 'If you want to download VNHAX CMD bypass,', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
    { type: 'popup', icon: Box, name: 'VNHAX IMGUI 4.1', popupText: 'If you want to download VNHAX IMGUI BYPASS,', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
    { type: 'popup', icon: Play, name: 'SETUP BYPASS', popupText: 'Watch video how to set up VNHAX Bypass and hack,', link: 'https://drive.google.com/file/d/1QL192xqm8s_10Qo3GCIEQQqvw3xMsClE/view?usp=sharing', video: true },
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

const CountdownButton = ({ link }: { link: string }) => {
    const [countdown, setCountdown] = useState<number | null>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    useEffect(() => {
        if (countdown === null) return;
        if (countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            setIsDownloading(true);
            setTimeout(() => {
                window.open(link, '_blank');
                setIsDownloading(false);
                setCountdown(null);
            }, 500);
        }
    }, [countdown, link]);

    const startCountdown = () => {
        if (countdown === null) {
            setCountdown(10);
        }
    };

    const progress = countdown !== null ? ((10 - countdown) / 10) * 100 : 0;

    return (
        <button
            onClick={startCountdown}
            disabled={countdown !== null}
            className="relative w-full h-12 rounded-lg bg-blue-600 text-white font-semibold overflow-hidden transition-all duration-300 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed"
        >
            <motion.div
                className="absolute top-0 left-0 h-full bg-green-500"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "linear" }}
            />
            <div className="relative z-10 flex items-center justify-center h-full">
                {isDownloading ? (
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                        <Check className="w-5 h-5" />
                        <span>Redirecting...</span>
                    </motion.div>
                ) : countdown !== null ? (
                    <span className="font-mono text-lg">{countdown}s</span>
                ) : (
                    <div className="flex items-center gap-2">
                        <Rocket className="w-5 h-5" />
                        <span>Launch Download</span>
                    </div>
                )}
            </div>
        </button>
    );
};


const ToolCard = ({ tool, index }: { tool: (typeof tools)[0], index: number }) => {
    const Icon = tool.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="group relative bg-gray-900/50 border border-blue-500/20 rounded-2xl overflow-hidden p-6 flex flex-col justify-between h-56 hover:border-blue-400 transition-all duration-300"
        >
            <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30 group-hover:opacity-40 transition-opacity"></div>
            <div 
                className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            
            <div className="relative z-10">
                <div className="w-12 h-12 bg-gray-800/80 rounded-lg flex items-center justify-center mb-4 border border-gray-700">
                    <Icon className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{tool.name}</h3>
                {tool.type === 'popup' && <p className="text-xs text-gray-400">{tool.popupText}</p>}
            </div>

            <div className="relative z-10 mt-auto">
                <CountdownButton link={tool.link} />
            </div>
        </motion.div>
    );
};


const DownloadPageContent = () => {
    return (
        <div className="bg-black text-white min-h-screen">
            <HomeHeader />
            <div className="relative pt-32 pb-16 px-4">
                <div className="absolute inset-0 -z-10 h-full w-full bg-black bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
                
                <motion.h1 
                    className="text-center text-white text-4xl lg:text-5xl font-bold mb-4"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Drivers and Tools
                </motion.h1>

                <motion.div 
                    className="text-center mb-12 text-lg text-gray-400 flex items-center justify-center gap-3"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <span>Winrar Files Password:</span>
                    <div className="flex gap-2">
                        {['1', '2', '3'].map((digit, i) => (
                            <motion.span
                                key={i}
                                className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-bold text-white shadow-lg"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                            >
                                {digit}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tools.map((tool, i) => (
                         <ToolCard key={`${tool.name}-${i}`} tool={tool} index={i} />
                    ))}
                </div>

            </div>
            <NewsletterSection />
            <Footer />
        </div>
    );
};

export default DownloadPageContent;
