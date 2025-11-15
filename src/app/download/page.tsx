'use client'
import React from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion } from 'framer-motion';
import { Download, Play, Terminal, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Box, Wrench, Wifi, FileArchive, Laptop } from 'lucide-react';
import Link from 'next/link';

const DownloadPageContent = () => {

    const tools = [
        { icon: <Terminal className="w-8 h-8 text-white" />, name: 'VNHAX CMD 4.1', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
        { icon: <Box className="w-8 h-8 text-white" />, name: 'VNHAX IMGUI 4.1', link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing' },
        { icon: <Play className="w-8 h-8 text-white" />, name: 'SETUP BYPASS', link: 'https://drive.google.com/file/d/1QL192xqm8s_10Qo3GCIEQQqvw3xMsClE/view?usp=sharing' },
        { icon: <Gamepad className="w-8 h-8 text-white" />, name: 'GAMELOOP 32 BIT', link: 'https://drive.google.com/file/d/1zPd4e56b6SrFOn1H1o-18rldvj3niACB/view' },
        { icon: <Monitor className="w-8 h-8 text-white" />, name: 'ULTRA VIEWER V6.6', link: 'https://drive.google.com/file/d/1HSaQGSzy6WdmX4vCvrYbePPqV30A2lBJ/view' },
        { icon: <Cog className="w-8 h-8 text-white" />, name: 'REVO UNINSTALLER', link: 'https://drive.google.com/file/d/1zN06kSycYIrII3siN9GI8go1OyMkzYwh/view' },
        { icon: <LayoutGrid className="w-8 h-8 text-white" />, name: 'VNHAX BYPASS TOOLS', link: 'https://drive.google.com/file/d/1gfw2qsqHRX-mwLQf9rHGCQKv3IWwByWg/view' },
        { icon: <Cpu className="w-8 h-8 text-white" />, name: 'VNHAX GAME DRIVER', link: 'https://drive.google.com/file/d/1bOQfinhc5yaQoPNgvwms3Qmai8RH4JWd/view' },
        { icon: <Box className="w-8 h-8 text-white" />, name: 'AIO RUNTIME TOOLS', link: 'https://drive.google.com/file/d/1Z8pFh463532z6EITsSvkdOxm9sWVeyon/view' },
        { icon: <Wrench className="w-8 h-8 text-white" />, name: 'DEVICE SPOOFER TOOL', link: 'https://drive.google.com/file/d/1nhJe3q38ngZ5ELa8pymQB-ZiKz10gREe/view' },
        { icon: <Wifi className="w-8 h-8 text-white" />, name: 'INTERNET SOCKET RESET', link: 'https://drive.google.com/file/d/1zrBcD6QS3KxkQhwI3pQ5T_Zv3xfFonDR/view' },
        { icon: <FileArchive className="w-8 h-8 text-white" />, name: 'PUBG GAME VERSIONS', link: 'https://www.mediafire.com/folder/cpk2xe4l5zdpd/PUBG+32BIT+4.1' },
        { icon: <Laptop className="w-8 h-8 text-white" />, name: 'DOWNLOAD WINDOWS 10', link: 'https://www.microsoft.com/en-us/software-download/windows10' },
        { icon: <Laptop className="w-8 h-8 text-white" />, name: 'DOWNLOAD WINDOWS 11', link: 'https://www.microsoft.com/en-us/software-download/windows11' }
    ];

    return (
        <div className="bg-black text-white min-h-screen">
            <HomeHeader />
            <div className="max-w-7xl mx-auto py-8 px-4">
                <motion.h1 
                    className="text-center text-white text-4xl lg:text-5xl font-bold mb-4 mt-20"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Drivers and Tools
                </motion.h1>

                <motion.div 
                    className="text-center mb-12 text-lg text-gray-300"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <span>Winrar Files Password: </span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-white shadow-lg animate-bounce" style={{ animationDelay: '0s' }}>1</span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-white shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>2</span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-bold text-white shadow-lg animate-bounce" style={{ animationDelay: '0.4s' }}>3</span>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tools.map((tool, i) => (
                         <motion.div 
                            key={tool.name}
                            className="group relative h-36 rounded-2xl overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                         >
                             <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-white/10 shadow-2xl shadow-purple-500/10"></div>
                             <div className="absolute inset-0 bg-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"></div>
                             <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 p-6">
                                 {tool.icon}
                                 <span className="text-base font-semibold text-center text-white">{tool.name}</span>
                                 <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0">
                                     <span className="sr-only">Download {tool.name}</span>
                                 </Link>
                                 <div className="absolute bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                     <div className="flex items-center justify-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white text-sm font-semibold backdrop-blur-md">
                                        <Download className="w-4 h-4" />
                                        Download
                                     </div>
                                 </div>
                             </div>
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
