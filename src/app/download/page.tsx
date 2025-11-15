
'use client'
import React from 'react';
import HomeHeader from '../header';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { Footer } from '@/components/ui/footer-section';
import { motion } from 'framer-motion';
import { Download, Play, Terminal, Gamepad, Monitor, Cog, LayoutGrid, Cpu, Box, Wrench, Wifi, FileArchive, Laptop } from 'lucide-react';
import Link from 'next/link';

const DownloadPageContent = () => {

    const popupTools = [
        {
            icon: <Terminal className="w-8 h-8 text-white" />,
            name: 'VNHAX CMD 4.1',
            popupText: 'If you want to download VNHAX CMD bypass,',
            link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing'
        },
        {
            icon: <Box className="w-8 h-8 text-white" />,
            name: 'VNHAX IMGUI 4.1',
            popupText: 'If you want to download VNHAX IMGUI BYPASS,',
            link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing'
        },
        {
            icon: <Play className="w-8 h-8 text-white" />,
            name: 'SETUP BYPASS',
            popupText: 'Watch video how to set up VNHAX Bypass and hack,',
            link: 'https://drive.google.com/file/d/1QL192xqm8s_10Qo3GCIEQQqvw3xMsClE/view?usp=sharing'
        }
    ];

    const flipToolsCol1 = [
        { icon: <Gamepad className="w-8 h-8 text-white" />, name: 'GAMELOOP 32 BIT', link: 'https://drive.google.com/file/d/1zPd4e56b6SrFOn1H1o-18rldvj3niACB/view' },
        { icon: <Monitor className="w-8 h-8 text-white" />, name: 'ULTRA VIEWER V6.6', link: 'https://drive.google.com/file/d/1HSaQGSzy6WdmX4vCvrYbePPqV30A2lBJ/view' },
        { icon: <Cog className="w-8 h-8 text-white" />, name: 'REVO UNINSTALLER', link: 'https://drive.google.com/file/d/1zN06kSycYIrII3siN9GI8go1OyMkzYwh/view' },
        { icon: <LayoutGrid className="w-8 h-8 text-white" />, name: 'VNHAX BYPASS TOOLS', link: 'https://drive.google.com/file/d/1gfw2qsqHRX-mwLQf9rHGCQKv3IWwByWg/view' }
    ];

    const flipToolsCol2 = [
        { icon: <Cpu className="w-8 h-8 text-white" />, name: 'VNHAX GAME DRIVER', link: 'https://drive.google.com/file/d/1bOQfinhc5yaQoPNgvwms3Qmai8RH4JWd/view' },
        { icon: <Box className="w-8 h-8 text-white" />, name: 'AIO RUNTIME TOOLS', link: 'https://drive.google.com/file/d/1Z8pFh463532z6EITsSvkdOxm9sWVeyon/view' },
        { icon: <Wrench className="w-8 h-8 text-white" />, name: 'DEVICE SPOOFER TOOL', link: 'https://drive.google.com/file/d/1nhJe3q38ngZ5ELa8pymQB-ZiKz10gREe/view' },
        { icon: <Wifi className="w-8 h-8 text-white" />, name: 'INTERNET SOCKET RESET', link: 'https://drive.google.com/file/d/1zrBcD6QS3KxkQhwI3pQ5T_Zv3xfFonDR/view' },
        { icon: <FileArchive className="w-8 h-8 text-white" />, name: 'PUBG GAME VERSIONS', link: 'https://www.mediafire.com/folder/cpk2xe4l5zdpd/PUBG+32BIT+4.1' },
        { icon: <Laptop className="w-8 h-8 text-white" />, name: 'DOWNLOAD WINDOWS 10', link: 'https://www.microsoft.com/en-us/software-download/windows10' },
        { icon: <Laptop className="w-8 h-8 text-white" />, name: 'DOWNLOAD WINDOWS 11', link: 'https://www.microsoft.com/en-us/software-download/windows11' }
    ];

    const renderFlipCard = (tool: any, index: number) => (
         <motion.div 
            key={tool.name}
            className="group relative h-36 [perspective:1000px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute w-full h-full [backface-visibility:hidden] rounded-2xl p-6 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-white/10 shadow-2xl shadow-purple-500/10">
                    {tool.icon}
                    <span className="text-base font-semibold text-center text-white">{tool.name}</span>
                </div>
                {/* Back Side */}
                <div className="absolute w-full h-full [backface-visibility:hidden] rounded-2xl p-6 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-600 to-blue-600 shadow-2xl shadow-blue-500/40 [transform:rotateY(180deg)]">
                    <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 text-center">
                         <Download className="w-10 h-10 text-white animate-bounce" />
                         <span className="font-semibold text-lg uppercase text-white">
                            Download Now
                        </span>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
     const renderPopupCard = (tool: any, index: number) => (
        <motion.div 
            key={tool.name}
            className="group relative h-36 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl shadow-purple-500/10 flex flex-col items-center justify-center p-6 gap-4 border border-white/10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            {tool.icon}
            <span className="text-base font-semibold text-center text-white">{tool.name}</span>
            <div className="absolute inset-0 bg-purple-600/90 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-sm text-white/90">
                    {tool.popupText}
                </p>
                <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-300 hover:text-white underline mt-2 text-base">
                    Click Here
                </Link>
            </div>
        </motion.div>
    );


    return (
        <div className="bg-black text-white min-h-screen">
            <HomeHeader />
            <div className="max-w-7xl mx-auto py-8 px-4">
                <motion.h1 
                    className="text-center text-white text-4xl lg:text-5xl font-bold mb-4 mt-20"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textShadow: '0 0 25px rgba(128, 0, 128, 0.5)' }}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 relative pt-8">
                    
                    {/* Column 1 */}
                    <div className="flex flex-col gap-6">
                        {popupTools.map((tool, i) => renderPopupCard(tool, i))}
                        {flipToolsCol1.map((tool, i) => renderFlipCard(tool, i + popupTools.length))}
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col gap-6">
                        {flipToolsCol2.map((tool, i) => renderFlipCard(tool, i))}
                    </div>
                </div>
            </div>
            <NewsletterSection />
            <Footer />
        </div>
    );
};

export default DownloadPageContent;
