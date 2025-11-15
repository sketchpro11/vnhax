
'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Check, Download, Video } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CountdownButtonProps {
    link: string;
    onFlip: () => void;
    isPopup?: boolean;
}

export const CountdownButton: React.FC<CountdownButtonProps> = ({ link, onFlip, isPopup }) => {
    const [countdown, setCountdown] = useState<number | null>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const startCountdown = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (countdown === null) {
            setCountdown(10);
            if (!isPopup) {
                onFlip();
            }
        }
    };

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
            }, 800);
        }
    }, [countdown, link]);

    const progress = countdown !== null ? (10 - countdown) * 10 : 0;
    const isCounting = countdown !== null && countdown > 0;
    const isCompleted = isDownloading;

    const getButtonContent = () => {
        if (isCompleted) {
            return (
                <motion.div
                    key="completed"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2"
                >
                    <Check className="w-4 h-4" />
                    <span>Redirecting</span>
                </motion.div>
            );
        }
        if (isCounting) {
            return (
                <motion.div
                    key="counting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center font-mono"
                >
                    <svg className="w-5 h-5 absolute" viewBox="0 0 20 20">
                        <circle
                            className="text-gray-600"
                            strokeWidth="2"
                            stroke="currentColor"
                            fill="transparent"
                            r="8"
                            cx="10"
                            cy="10"
                        />
                        <motion.circle
                            className="text-blue-500"
                            strokeWidth="2"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="transparent"
                            r="8"
                            cx="10"
                            cy="10"
                            initial={{ strokeDashoffset: 2 * Math.PI * 8 }}
                            animate={{ strokeDashoffset: (2 * Math.PI * 8) * (1 - progress / 100) }}
                            transition={{ duration: 1, ease: 'linear' }}
                            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                            strokeDasharray={2 * Math.PI * 8}
                        />
                    </svg>
                    <span className="text-sm">{countdown}</span>
                </motion.div>
            );
        }
        return (
            <motion.div
                key="default"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
            >
                {isPopup ? <Download className="w-4 h-4" /> : <Rocket className="w-4 h-4" />}
                <span>{isPopup ? "Download" : "Launch"}</span>
            </motion.div>
        );
    };

    return (
        <button
            onClick={startCountdown}
            disabled={countdown !== null}
            className={cn(
                "relative w-full h-10 rounded-lg text-white font-semibold overflow-hidden transition-all duration-300",
                "bg-blue-600/50 border border-blue-500/50 backdrop-blur-sm",
                "hover:bg-blue-600/70 hover:border-blue-500",
                "disabled:bg-gray-700/50 disabled:border-gray-600 disabled:cursor-not-allowed",
                "disabled:hover:bg-gray-700/50 disabled:hover:border-gray-600"
            )}
        >
            <div className="relative z-10 flex items-center justify-center h-full text-sm">
                <AnimatePresence mode="wait">
                    {getButtonContent()}
                </AnimatePresence>
            </div>
        </button>
    );
};
