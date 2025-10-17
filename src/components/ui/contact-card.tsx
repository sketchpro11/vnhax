import React from 'react';
import { cn } from '@/lib/utils';
import {
	LucideIcon,
} from 'lucide-react';
import { BorderBeam } from './border-beam';

type ContactInfoProps = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	label: string;
	value: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	// Content props
	title?: string;
	description?: string;
	phones?: Omit<ContactInfoProps, 'icon'>[];
    emails?: Omit<ContactInfoProps, 'icon'>[];
    addresses?: Omit<ContactInfoProps, 'icon'>[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Contact With Us',
	description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
	phones,
    emails,
    addresses,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'bg-card border relative grid h-full w-full shadow-md rounded-2xl overflow-hidden md:grid-cols-2 lg:grid-cols-3',
				className,
			)}
			{...props}
		>
            <BorderBeam />
			<div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full space-y-4 px-4 py-8 md:p-8">
					<h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
						{title}
					</h1>
					<p className="text-muted-foreground max-w-xl text-sm md:text-base lg:text-lg">
						{description}
					</p>
					<div className="grid gap-4 pt-4 md:grid-cols-2">
                        {phones && phones.length > 0 && (
                            <div className="space-y-2">
                                {phones.map((info, index) => (
                                    <ContactInfo key={`phone-${index}`} {...info} />
                                ))}
                            </div>
                        )}
                        {emails && emails.length > 0 && (
                             <div className="space-y-2">
                                {emails.map((info, index) => (
                                    <ContactInfo key={`email-${index}`} {...info} />
                                ))}
                            </div>
                        )}
                        {addresses && addresses.length > 0 && (
                            <div className="space-y-2">
                                {addresses.map((info, index) => (
                                    <ContactInfo key={`address-${index}`} {...info} />
                                ))}
                            </div>
                        )}
					</div>
				</div>
			</div>
			<div
				className={cn(
					'bg-muted/20 flex h-full w-full items-center border-t p-6 md:col-span-1 md:border-t-0 md:border-l',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	className,
	...props
}: ContactInfoProps) {
	return (
		<div className={cn('flex items-center gap-4 py-2', className)} {...props}>
			<div className="bg-muted/40 rounded-lg p-3 border">
				<Icon className="h-5 w-5 text-primary" />
			</div>
			<div>
				<p className="font-medium text-foreground">{label}</p>
				<p className="text-muted-foreground text-sm">{value}</p>
			</div>
		</div>
	);
}
