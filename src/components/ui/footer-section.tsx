
'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BotMessageSquare, Code, MessageSquare, Phone, Send, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { XIcon } from '@/app/header';

interface FooterLink {
	title: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }> | React.ReactNode;
}

interface FooterSection {
	label: string;
	links: FooterLink[];
}

const footerLinks: FooterSection[] = [
	{
		label: 'Pages',
		links: [
			{ title: 'Courses', href: '/courses' },
			{ title: 'Sitemap', href: '/sitemap' },
			{ title: 'Products', href: '/products' },
			{ title: 'Free Tools', href: '/free-tools' },
			{ title: 'Components', href: '/components' },
		],
	},
	{
		label: 'Community',
		links: [
			{ title: 'FAQ', href: '/faq' },
			{ title: 'Blog', href: '/blog' },
			{ title: 'Reseller', href: '/reseller' },
			{ title: 'Streaming', href: '/streaming' },
			{ title: 'Content Creator', href: '/content-creator' },
		],
	},
	{
		label: 'Legal',
		links: [
			{ title: 'About Us', href: '/about' },
			{ title: 'Contact', href: '/contact' },
			{ title: 'Disclaimer', href: '/disclaimer' },
			{ title: 'Privacy Policy', href: '/privacy' },
			{ title: 'Terms of Service', href: '/terms' },
		],
	},
	{
		label: 'Social Links',
		links: [
			{ title: 'WhatsApp', href: 'https://wa.me/923355448505', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current"><title>WhatsApp</title><path d="M12.04 2.01A10.01 10.01 0 0 0 2 12.05a10 10 0 0 0 10.04 10.04 10 10 0 0 0 10.04-10.04A10 10 0 0 0 12.04 2.01zM12.04 20.1a8.04 8.04 0 0 1-8.03-8.04A8.04 8.04 0 0 1 12.04 4a8.04 8.04 0 0 1 8.03 8.04 8.04 8.04 0 0 1-8.03 8.06zm4.43-5.22c-.22-.11-.74-1.22-1.42-1.47s-1.12.33-1.38.74-1.4 1.4-1.4 1.4-.28.33-.53.11a6.34 6.34 0 0 1-2.9-2.04c-.33-.53-.22-.73.11-1a1.27 1.27 0 0 0 .33-.44.83.83 0 0 0-.1-1l-2.1-3.6a.63.63 0 0 0-.74-.33c-.22 0-2 .1-2 .1s-1.12.53-1.12 1.47a6.32 6.32 0 0 0 1.27 4.1 12.53 12.53 0 0 0 5.4 4.54c.67.22 1.33.44 1.88.33.67-.11 1.69-.89 1.8-1.58a1.2 1.2 0 0 0-.1-1.11z"/></svg> },
			{ title: 'Discord', href: 'https://discord.gg/vnhax', icon: <svg className="w-[16px] h-[16px]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">   <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z"/> </svg> },
			{ title: 'Telegram', href: 'https://t.me/vnhax', icon: <Send className="h-4 w-4" /> },
            { title: 'Twitter', href: 'https://x.com/vnhax', icon: <XIcon className="h-3 w-3 fill-current" /> },
		],
	},
];

export function Footer() {
	return (
		<footer className="md:rounded-t-3xl relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-2xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] px-6 pt-12 lg:pt-16 pb-8">
			<div className="absolute top-0 left-0 right-0 h-20 w-full rounded-t-3xl border-t border-x border-foreground/10" style={{borderBottom: 'none'}} />

			<div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
				<AnimatedContainer className="space-y-4 xl:col-span-1">
					<Link href="/" className="text-2xl font-headline font-bold">VNHAX</Link>
                    <p className="text-muted-foreground text-sm">
                        Vnhax provides powerful tools and drivers for PUBG Mobile and other popular titles, delivering top-tier game optimization for PC, iOS, and Android. Our safe gaming tools are designed to reduce lag, increase FPS, and boost gameplay performance, ensuring a secure and enhanced experience for every gamer.
                    </p>
				</AnimatedContainer>

				<div className="grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2">
					{footerLinks.map((section, index) => (
						<AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
							<div className="md:mb-0">
								<h3 className="text-sm font-headline font-medium">{section.label}</h3>
								<ul className="text-muted-foreground mt-4 space-y-2 text-sm">
									{section.links.map((link) => (
										<li key={link.title}>
											<a
												href={link.href}
												className="hover:text-foreground inline-flex items-center gap-1 transition-all duration-300"
											>
												{link.icon && <span className="size-4 flex items-center justify-center">{link.icon}</span>}
												{link.title}
											</a>
										</li>
									))}
								</ul>
							</div>
						</AnimatedContainer>
					))}
				</div>
			</div>
            <div className="w-full h-px bg-foreground/10 my-8" />
			<div className="w-full flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
				<p className="text-muted-foreground text-sm order-2 md:order-1 text-center md:text-left">
					© 2025 VNHAX. All rights reserved.
				</p>
                <div className="flex items-center gap-2 order-1 md:order-2">
                    <p className="text-muted-foreground text-sm">
                        Developed by{' '}
                        <a href="https://umarhashmi.dev" target="_blank" rel="noopener noreferrer" className="hover:underline">
                            <span className="text-primary">Umar Hashmi</span>
                        </a>
                    </p>
                </div>
			</div>
		</footer>
	);
};

type ViewAnimationProps = {
	delay?: number;
	className?: ComponentProps<typeof motion.div>['className'];
	children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
	return (
		<motion.div
			initial={{ filter: 'blur(4px)', translateY: 8, opacity: 0 }}
			whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={{ delay, duration: 0.5 }}
			className={className}
		>
			{children}
		</motion.div>
	);
};


    