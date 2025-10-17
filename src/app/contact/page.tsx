'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import HomeHeader from '../header';
import { Footer } from '@/components/ui/footer-section';
import { Mail, Phone, MapPin, LifeBuoy, ArrowUpRight, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import FaqSection from '@/components/sections/faq-section';
import { NewsletterSection } from '@/components/ui/newsletter-section';
import { ContactPage as NewContactPage } from '@/components/ui/contact-page';

export default function ContactPage() {
    return (
        <div className="relative dark:bg-black bg-white">
            <HomeHeader />
            <NewContactPage />
            <Footer />
        </div>
    );
}
