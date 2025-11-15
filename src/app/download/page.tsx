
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
            icon: <Terminal className="w-6 h-6 text-white" />,
            name: 'VNHAX CMD 4.1',
            popupText: 'If you want to download VNHAX CMD bypass,',
            link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing'
        },
        {
            icon: <Box className="w-6 h-6 text-white" />,
            name: 'VNHAX IMGUI 4.1',
            popupText: 'If you want to download VNHAX IMGUI BYPASS,',
            link: 'https://drive.google.com/file/d/1-6xRRKUB4GIeDEKUD7CnEH5_lPNFHgVO/view?usp=sharing'
        },
        {
            icon: <Play className="w-6 h-6 text-white" />,
            name: 'SETUP BYPASS',
            popupText: 'Watch video how to set up VNHAX Bypass and hack,',
            link: 'https://drive.google.com/file/d/1QL192xqm8s_10Qo3GCIEQQqvw3xMsClE/view?usp=sharing'
        }
    ];

    const flipToolsCol1 = [
        { icon: <Gamepad className="w-6 h-6 text-white" />, name: 'GAMELOOP 32 BIT', link: 'https://drive.google.com/file/d/1zPd4e56b6SrFOn1H1o-18rldvj3niACB/view' },
        { icon: <Monitor className="w-6 h-6 text-white" />, name: 'ULTRA VIEWER V6.6', link: 'https://drive.google.com/file/d/1HSaQGSzy6WdmX4vCvrYbePPqV30A2lBJ/view' },
        { icon: <Cog className="w-6 h-6 text-white" />, name: 'REVO UNINSTALLER', link: 'https://drive.google.com/file/d/1zN06kSycYIrII3siN9GI8go1OyMkzYwh/view' },
        { icon: <LayoutGrid className="w-6 h-6 text-white" />, name: 'VNHAX BYPASS TOOLS', link: 'https://drive.google.com/file/d/1gfw2qsqHRX-mwLQf9rHGCQKv3IWwByWg/view' }
    ];

    const flipToolsCol2 = [
        { icon: <Cpu className="w-6 h-6 text-white" />, name: 'VNHAX GAME DRIVER', link: 'https://drive.google.com/file/d/1bOQfinhc5yaQoPNgvwms3Qmai8RH4JWd/view' },
        { icon: <Box className="w-6 h-6 text-white" />, name: 'AIO RUNTIME TOOLS', link: 'https://drive.google.com/file/d/1Z8pFh463532z6EITsSvkdOxm9sWVeyon/view' },
        { icon: <Wrench className="w-6 h-6 text-white" />, name: 'DEVICE SPOOFER TOOL', link: 'https://drive.google.com/file/d/1nhJe3q38ngZ5ELa8pymQB-ZiKz10gREe/view' },
        { icon: <Wifi className="w-6 h-6 text-white" />, name: 'INTERNET SOCKET RESET', link: 'https://drive.google.com/file/d/1zrBcD6QS3KxkQhwI3pQ5T_Zv3xfFonDR/view' },
        { icon: <FileArchive className="w-6 h-6 text-white" />, name: 'PUBG GAME VERSIONS', link: 'https://www.mediafire.com/folder/cpk2xe4l5zdpd/PUBG+32BIT+4.1' },
        { icon: <Laptop className="w-6 h-6 text-white" />, name: 'DOWNLOAD WINDOWS 10', link: 'https://www.microsoft.com/en-us/software-download/windows10' },
        { icon: <Laptop className="w-6 h-6 text-white" />, name: 'DOWNLOAD WINDOWS 11', link: 'https://www.microsoft.com/en-us/software-download/windows11' }
    ];

    const renderCard = (tool: any, index: number) => (
         <motion.div 
            className="group relative h-32 [perspective:1000px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:rotate-y-180">
                <div className="absolute w-full h-full [backface-visibility:hidden] rounded-lg p-4 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg">
                    {tool.icon}
                    <span className="text-sm font-medium text-center text-white">{tool.name}</span>
                </div>
                <div className="absolute w-full h-full [backface-visibility:hidden] rounded-lg p-4 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg [transform:rotateY(180deg)]">
                    <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2">
                         <Download className="w-8 h-8 text-white animate-bounce" />
                         <span className="font-semibold text-sm uppercase text-white bg-gradient-to-br from-purple-700 to-blue-700 px-4 py-2 rounded-full shadow-inner hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                            Download Now
                        </span>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
     const renderPopupCard = (tool: any, index: number) => (
        <motion.div 
            className="group relative h-32 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg shadow-lg flex flex-col items-center justify-center p-4 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            {tool.icon}
            <span className="text-sm font-medium text-center text-white">{tool.name}</span>
            <div className="absolute inset-0 bg-purple-600 rounded-lg p-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs text-center text-white">
                    {tool.popupText} <Link href={tool.link} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-300 hover:text-white underline">click here</Link>.
                </p>
            </div>
        </motion.div>
    );


    return (
        <div className="bg-black text-white min-h-screen">
            <HomeHeader />
            <div className="max-w-7xl mx-auto py-8 px-4">
                <motion.h1 
                    className="text-center text-white text-4xl font-bold mb-4 mt-20"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textShadow: '0 0 20px rgba(34, 211, 238, 0.3)' }}
                >
                    Drivers and Tools
                </motion.h1>

                <motion.div 
                    className="text-center mb-12 text-lg"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <span>Winrar Files Password: </span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg animate-bounce" style={{ animationDelay: '0s' }}>1</span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg animate-bounce" style={{ animationDelay: '0.2s' }}>2</span>
                    <span className="inline-block px-4 py-2 mx-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg animate-bounce" style={{ animationDelay: '0.4s' }}>3</span>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-12 justify-center items-stretch relative pt-8">
                    <div className="flex flex-col gap-4 flex-1 max-w-md">
                        {popupTools.map((tool, i) => renderPopupCard(tool, i))}
                        {flipToolsCol1.map((tool, i) => renderCard(tool, i + popupTools.length))}
                    </div>

                    <div className="hidden lg:flex justify-center items-center">
                        <div className="w-1 h-full bg-gradient-to-b from-transparent via-purple-500 to-transparent relative">
                            <motion.div 
                                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_center,_#CE7CF5,_transparent)]"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5, type: 'spring' }}
                            >
                                <div className="w-6 h-6 bg-purple-500 rounded-full shadow-[0_0_20px_#CE7CF5] animate-pulse" />
                            </motion.div>
                        </div>
                    </div>

                    <div className="block lg:hidden w-4/5 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto my-8 relative">
                        <motion.div 
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-[radial-gradient(circle_at_center,_#CE7CF5,_transparent)]"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5, type: 'spring' }}
                        >
                            <div className="w-5 h-5 bg-purple-500 rounded-full shadow-[0_0_20px_#CE7CF5] animate-pulse" />
                        </motion.div>
                    </div>

                    <div className="flex flex-col gap-4 flex-1 max-w-md">
                        {flipToolsCol2.map((tool, i) => renderCard(tool, i))}
                    </div>
                </div>
            </div>
            <NewsletterSection />
            <Footer />
        </div>
    );
};

export default DownloadPageContent;

    