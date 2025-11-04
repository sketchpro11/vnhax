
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
			{ title: 'Whatsapp', href: 'https://wa.me/923355448505', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current"><title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg> },
			{ title: 'Discord', href: 'https://discord.gg/vnhax', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current"><title>Discord</title><path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4464.8145-.6667 1.3015-1.2482-.3342-2.5833-.3342-3.8314 0-.2203-.487-1.4556-1.9213-1.6667-2.3015a.0741.0741 0 0 0-.0785-.0371 19.7913 19.7913 0 0 0-4.8851 1.5152.069.069 0 0 0-.0318.0581c-.02.12-.04.24-.05.37v.05c-.01.12-.01.24-.01.37 0 4.8852 3.8314 9.1354 8.8892 9.1354 5.0577 0 8.8892-4.2502 8.8892-9.1354v-.05c0-.12-.01-.25-.02-.37v-.05c-.01-.13-.03-.25-.05-.37a.069.069 0 0 0-.0318-.0581zM8.02 12.3312c-.9413 0-1.7056-.7832-1.7056-1.7552 0-.972 1.7638-1.7552 1.7056-1.7552.9495 0 1.7056.7832 1.7056 1.7552 0 .972-.7561 1.7552-1.7056 1.7552zm7.95-1.7552c0-.972.7561-1.7552 1.7056-1.7552.9495 0 1.7056.7832 1.7056 1.7552s-.7561 1.7552-1.7056 1.7552c-.9495 0-1.7056-.7832-1.7056-1.7552z"/></svg> },
			{ title: 'Telegram', href: 'https://t.me/vnhax', icon: <Send className="h-4 w-4" /> },
            { title: 'X', href: 'https://x.com/vnhax', icon: <XIcon className="h-3 w-3 fill-current" /> },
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
