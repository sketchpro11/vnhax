
'use client';
import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BotMessageSquare, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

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
			{ title: 'Social Media', href: '/social-media' },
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
			{ title: 'Support Team', href: '#', icon: <Image src="https://iili.io/Ke0mMIs.png" alt="Whatsapp" width={16} height={16} /> },
			{ title: 'Developer', href: '#', icon: <Image src="https://iili.io/Ke0mWQf.png" alt="Developer" width={16} height={16} /> },
			{ title: 'Discord', href: '#', icon: <Image src="https://iili.io/Ke0mVhG.png" alt="Discord" width={16} height={16} /> },
			{ title: 'Telegram', href: '#', icon: <Image src="https://iili.io/Ke0mhB4.png" alt="Telegram" width={16} height={16} /> },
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
								<h3 className="text-sm font-medium">{section.label}</h3>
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
					Vnhax provides powerful tools and drivers for PUBG Mobile and other popular titles, delivering top-tier game optimization for PC, iOS, and Android. Our safe gaming tools are designed to reduce lag, increase FPS, and boost gameplay performance, ensuring a secure and enhanced experience for every gamer.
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
