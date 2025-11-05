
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
            { title: 'Twitter', href: 'https://x.com/umarhashmi_dev', icon: <XIcon className="h-3 w-3 fill-current" /> },
			{ title: 'Discord', href: 'https://discord.gg/Dfrtu2tZeU', icon: <svg className="w-[24px] h-[24px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">   <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z"/> </svg> },
			{ title: 'Telegram', href: 'https://t.me/+sjGfBRifeBM0NzE0', icon: <Send className="h-4 w-4" /> },
			{ title: 'WhatsApp', href: 'http://wa.me/+923355448505', icon: <svg className="w-[24px] h-[24px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">   <path fill="currentColor" fillRule="evenodd" d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z" clipRule="evenodd"/>   <path fill="currentColor" d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z"/> </svg> },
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


    

    