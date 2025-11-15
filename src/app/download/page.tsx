
'use client';
import React from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion } from 'framer-motion';
import { Download, Play, Terminal, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Box, Wrench, Wifi, FileArchive, Laptop, Link as LinkIcon, Rocket, Check } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CountdownButton } from '@/components/ui/countdown-button';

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
    const isPopup = tool.type === 'popup';
    const [isFlipped, setIsFlipped] = React.useState(false);

    const cardVariants = {
        initial: { opacity: 0, y: 50, scale: 0.95 },
        animate: { 
            opacity: 1, y: 0, scale: 1,
            transition: { duration: 0.5, delay: index * 0.07, ease: "easeOut" }
        }
    };
    
    return (
        <motion.div
            variants={cardVariants}
            className="group [perspective:1000px] h-40"
        >
            <div 
                className={cn(
                    "relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]",
                    {'[transform:rotateY(180deg)]': isFlipped && !isPopup}
                )}
            >
                {/* Front Side */}
                <div className="absolute w-full h-full [backface-visibility:hidden] rounded-2xl bg-gray-900/60 border border-blue-500/20 shadow-xl backdrop-blur-sm p-5 flex flex-col justify-between overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(37,99,235,0.15),transparent_40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
                            <Icon className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">{tool.name}</h3>
                            {isPopup && <p className="text-xs text-gray-400">{tool.popupText}</p>}
                        </div>
                    </div>
                    <div className="mt-auto">
                        <CountdownButton link={tool.link} onFlip={() => setIsFlipped(true)} isPopup={isPopup} />
                    </div>
                </div>

                {/* Back Side (for flip cards) */}
                {!isPopup && (
                    <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-gray-900/80 border border-green-500/30 shadow-2xl backdrop-blur-md p-5 flex flex-col items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(40,150,90,0.2),transparent_60%)]"></div>
                        <Check className="w-12 h-12 text-green-400 mb-2" />
                        <p className="text-lg font-semibold text-white">Downloading...</p>
                        <p className="text-xs text-gray-400">Your download has started.</p>
                        <button onClick={() => setIsFlipped(false)} className="absolute bottom-3 text-xs text-gray-500 hover:text-gray-300 transition-colors">Go Back</button>
                    </div>
                )}
            </div>
        </motion.div>
    );
};


const DownloadPageContent = () => {
    const leftTools = tools.slice(0, 7);
    const rightTools = tools.slice(7);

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
                
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                    {/* Left Column */}
                    <motion.div 
                        className="w-full md:w-1/2 space-y-6"
                        initial="initial"
                        animate="animate"
                    >
                        {leftTools.map((tool, i) => (
                            <ToolCard key={`left-${tool.name}-${i}`} tool={tool} index={i} />
                        ))}
                    </motion.div>
                    
                    {/* Divider */}
                    <div className="hidden md:flex flex-col items-center h-full self-stretch">
                        <div className="w-px h-full bg-gradient-to-b from-transparent via-blue-500/50 to-transparent"></div>
                    </div>
                     <div className="block md:hidden w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent my-8"></div>


                    {/* Right Column */}
                    <motion.div 
                        className="w-full md:w-1/2 space-y-6"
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
