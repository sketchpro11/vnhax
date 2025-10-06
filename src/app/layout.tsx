import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider, ThemeWrapper } from '@/context/ThemeContext';
import "./App.css";

export const metadata: Metadata = {
  title: 'BlankCanvas',
  description: 'A simple digital canvas to unleash your creativity.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          <ThemeWrapper>
            {children}
            <Toaster />
          </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
