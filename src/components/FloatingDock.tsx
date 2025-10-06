"use client";
import { useState, useEffect } from 'react';
import { Home, Download, Video, Store, FileText, Mail, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './FloatingDock.css';

const FloatingDock = () => {
    const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(false);
    const { toggleTheme } = useTheme();

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const dockItems = [
        { title: 'Home', icon: Home, href: '#' },
        { title: 'Download', icon: Download, href: '#download' },
        { title: 'Streamer', icon: Video, href: '#streamer' },
        { title: 'Reseller', icon: Store, href: '#reseller' },
        { title: 'changeLog', icon: FileText, href: '#changelog' },
        { title: 'Proof', icon: Mail, href: '#proof' },
        { title: 'theme change', icon: Palette, href: '#' },
    ];

    const handleMouseEnter = (title: string) => {
        if (!isMobile) {
            setActiveTooltip(title);
        }
    };

    const handleMouseLeave = () => {
        if (!isMobile) {
            setActiveTooltip(null);
        }
    };

    const handleTouchStart = (title: string, e: React.TouchEvent) => {
        e.preventDefault();
        setActiveTooltip(title);
        setTimeout(() => {
            setActiveTooltip(null);
        }, 1000);
    };

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, item: typeof dockItems[0]) => {
        if (item.title === 'theme change') {
            e.preventDefault();
            toggleTheme();
        } else if (isMobile) {
            e.preventDefault();
            // Allow tooltip to show, then navigate
            setTimeout(() => {
                if (item.href.startsWith('#')) {
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: 'smooth' });
                } else {
                    window.location.href = item.href;
                }
            }, 150);
        }
    };


    return (
        <div className="floating-dock-wrapper">
            <div className="floating-dock">
                {dockItems.map((item) => (
                    <div key={item.title} className="dock-item-wrapper">
                        <a
                            href={item.href}
                            className={`dock-button ${activeTooltip === item.title ? 'active' : ''}`}
                            aria-label={item.title}
                            title={item.title}
                            tabIndex={0}
                            onMouseEnter={() => handleMouseEnter(item.title)}
                            onMouseLeave={handleMouseLeave}
                            onTouchStart={(e) => handleTouchStart(item.title, e)}
                            onClick={(e) => handleClick(e, item)}
                        >
                            <item.icon strokeWidth={1.5} size={20} />
                        </a>
                        {activeTooltip === item.title && !isMobile && (
                            <div className="dock-tooltip">
                                <span className="tooltip-text">{item.title}</span>
                                <div className="tooltip-arrow"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FloatingDock;
