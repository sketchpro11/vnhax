
'use client';
import React from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion } from 'framer-motion';
import { Download, Play, Terminal, Box, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Wrench, Wifi, FileArchive, Laptop, Link as LinkIcon } from 'lucide-react';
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

const ArcLayout = ({ children }: { children: React.ReactNode }) => {
    const childArray = React.Children.toArray(children);
    const numChildren = childArray.length;
    const radius = 400; // adjust radius as needed
    const angleStep = Math.PI / (numChildren - 1);

    return (
        <div className="relative w-full h-[300px] hidden lg:flex justify-center items-center">
            {React.Children.map(childArray, (child, i) => {
                const angle = i * angleStep - Math.PI / 2;
                const x = radius * Math.cos(angle);
                const y = radius * Math.sin(angle);
                return (
                    <div
                        className="absolute"
                        style={{
                            transform: `translate(${x}px, ${y}px)`
                        }}
                    >
                        {child}
                    </div>
                );
            })}
        </div>
    );
};

const ToolCard = ({ tool }: { tool: typeof tools[0] }) => {
    const Icon = tool.icon;
    const [isFlipped, setIsFlipped] = React.useState(false);

    const cardContent = (
        <div className="flex flex-col items-center justify-center gap-2 text-center p-4 h-full">
            <Icon className="w-8 h-8 text-primary" />
            <span className="text-sm font-semibold text-foreground mt-1">{tool.name}</span>
        </div>
    );

    if (tool.type === 'popup') {
        return (
            <motion.div
                whileHover="hover"
                className="group relative w-48 h-32"
            >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative w-full h-full bg-card rounded-xl border border-border flex flex-col items-center justify-center cursor-pointer">
                    {cardContent}
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        variants={{ hover: { opacity: 1, y: 0, scale: 1 } }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100"
                    >
                        <p className="text-sm text-gray-300 mb-3">{tool.popupText}</p>
                        <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors">
                            {tool.video ? 'Watch Video' : 'Click Here'} <LinkIcon className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="w-48 h-32 [perspective:1000px]">
            <motion.div
                className="relative w-full h-full transition-transform duration-500"
                style={{ transformStyle: 'preserve-3d' }}
                onHoverStart={() => setIsFlipped(true)}
                onHoverEnd={() => setIsFlipped(false)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
            >
                {/* Front */}
                <div className="absolute w-full h-full bg-card rounded-xl border border-border [backface-visibility:hidden]">
                    {cardContent}
                </div>
                {/* Back */}
                <div className="absolute w-full h-full bg-primary rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden] flex items-center justify-center">
                    <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 text-primary-foreground">
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1 }}>
                            <Download className="w-8 h-8" />
                        </motion.div>
                        <span className="text-sm font-semibold">Download Now</span>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};


const DownloadPageContent = () => {
    return (
        <div className="bg-background text-white min-h-screen">
            <HomeHeader />
            <div className="max-w-7xl mx-auto py-8 px-4">
                <motion.h1 
                    className="text-center text-foreground text-4xl lg:text-5xl font-bold mb-4 mt-20"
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
                                className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-white shadow-lg"
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                            >
                                {digit}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Desktop Arc Layout */}
                <div className="hidden lg:block my-24">
                   <ArcLayout>
                        {tools.map((tool, i) => (
                           <ToolCard key={`${tool.name}-${i}`} tool={tool} />
                        ))}
                    </ArcLayout>
                </div>
                
                 {/* Mobile Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden">
                    {tools.map((tool, i) => (
                         <motion.div 
                            key={`${tool.name}-${i}-mobile`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            className="flex justify-center"
                         >
                            <ToolCard tool={tool} />
                         </motion.div>
                    ))}
                </div>

            </div>
            <NewsletterSection />
            <Footer />
        </div>
    );
};

export default DownloadPageContent;

    