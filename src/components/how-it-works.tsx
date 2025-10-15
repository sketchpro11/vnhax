'use client'
import { Card, CardContent } from '@/components/ui/card'
import { Shield, Users, Download, ArrowDown, User } from 'lucide-react'
import Image from 'next/image'

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-32 dark:bg-transparent">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">How It Works</h2>
          <p className="text-muted-foreground md:text-lg mt-2 max-w-2xl mx-auto">
            A simple, three-step process to elevate your gaming experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: 100% Customizable */}
          <Card className="col-span-1 flex flex-col items-center justify-center p-6 bg-card">
            <div className="relative flex items-center justify-center h-24 w-48">
              <div className="absolute inset-0 border-2 border-muted-foreground/20 rounded-full"></div>
              <span className="font-headline text-5xl font-semibold text-foreground">100%</span>
            </div>
            <h3 className="font-headline mt-4 text-2xl font-semibold text-foreground">Customizable</h3>
          </Card>

          {/* Card 2: Secure by default */}
          <Card className="col-span-1 flex flex-col items-center justify-center p-6 bg-card text-center">
            <div className="relative flex items-center justify-center h-24 w-24 rounded-full border-2 border-muted-foreground/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                <path d="M12 12h.01" />
                <path d="M7.5 15.5h.01" />
                <path d="M7.5 8.5h.01" />
                <path d="M16.5 15.5h.01" />
                <path d="M16.5 8.5h.01" />
                <path d="M10 12h.01" />
                <path d="M14 12h.01" />
                <path d="M7 5.07A7 7 0 0 1 12 3a7 7 0 0 1 5 2.07" />
                <path d="M5.07 7A7 7 0 0 1 3 12a7 7 0 0 1 2.07 5" />
                <path d="M12 21a7 7 0 0 1-5-2.07" />
                <path d="M18.93 17A7 7 0 0 1 21 12a7 7 0 0 1-2.07-5" />
                 <path d="M2 12H22" />
              </svg>
            </div>
            <h3 className="font-headline mt-4 text-lg font-semibold text-foreground">Secure by default</h3>
            <p className="text-muted-foreground text-sm mt-2">
              Provident fugit and vero voluptate. magnam magni doloribus dolores voluptates a sapiente nisi.
            </p>
          </Card>

          {/* Card 3: Faster than light */}
          <Card className="col-span-1 flex flex-col items-center justify-center p-6 bg-card text-center">
            <div className="w-full">
                <div className='flex justify-between items-center w-full mb-4'>
                    <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                        <div className='p-1 rounded-full bg-muted'>
                            <ArrowDown size={12}/>
                        </div>
                        <span>Download</span>
                    </div>
                    <span className='text-xs text-muted-foreground'>14,34 mbps</span>
                </div>
                <svg width="100%" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 20C10.5 5 15.5 30 25 20C34.5 10 40.5 35 50 20C59.5 5 65.5 30 75 20C84.5 10 90.5 35 100 20C109.5 5 115.5 30 125 20C134.5 10 140.5 35 150 20C159.5 5 165.5 30 175 20C184.5 10 190.5 35 198 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
            </div>
             <h3 className="font-headline mt-4 text-lg font-semibold text-foreground">Faster than light</h3>
            <p className="text-muted-foreground text-sm mt-2">
              Provident fugit vero voluptate. magnam magni doloribus dolores voluptates inventore nisi.
            </p>
          </Card>
          
          {/* Card 4: Faster than light */}
          <Card className="col-span-1 md:col-span-2 flex flex-col md:flex-row gap-6 p-6 bg-card">
            <div className='flex-1'>
                <div className="flex items-center justify-center h-10 w-10 rounded-full border-2 border-muted-foreground/20 mb-4">
                    <Shield size={20} className='text-muted-foreground' />
                </div>
                <h3 className="font-headline text-lg font-semibold text-foreground">Faster than light</h3>
                <p className="text-muted-foreground text-sm mt-2">
                  Provident fugit vero voluptate. Voluptates a sapiente inventore nisi.
                </p>
            </div>
            <div className='flex-1 flex items-center justify-center'>
                 <div className="w-full h-full p-4 border border-muted-foreground/20 rounded-lg">
                    <div className="flex gap-1 mb-4">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                    </div>
                    <svg width="100%" height="80" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 78C10.5 63 15.5 88 25 78C34.5 68 33 23 50 48C59.5 63 65.5 38 75 48C84.5 58 90.5 13 100 28C109.5 -17 115.5 58 125 48C134.5 38 140.5 73 150 58C159.5 43 165.5 78 175 68C184.5 58 190.5 23 198 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill='none'/>
                    </svg>
                 </div>
            </div>
          </Card>

          {/* Card 5: Keep your loved ones safe */}
           <Card className="col-span-1 flex flex-col p-6 bg-card">
              <div className="flex items-center justify-center h-10 w-10 rounded-full border-2 border-muted-foreground/20 mb-4">
                  <Users size={20} className='text-muted-foreground' />
              </div>
              <h3 className="font-headline text-lg font-semibold text-foreground">Keep your loved ones safe</h3>
              <p className="text-muted-foreground text-sm mt-2 mb-6">
                Voluptate. magnam magni doloribus dolores voluptates a sapiente inventore nisi.
              </p>
              <div className="space-y-4 flex-grow flex flex-col justify-end">
                <div className='flex justify-between items-center'>
                    <span className='text-sm font-medium border rounded px-2 py-1 bg-background'>Likeur</span>
                     <Image src="https://i.pravatar.cc/40?img=1" width={32} height={32} alt="avatar" className="rounded-full" />
                </div>
                 <div className='flex justify-between items-center'>
                     <Image src="https://i.pravatar.cc/40?img=2" width={32} height={32} alt="avatar" className="rounded-full" />
                    <span className='text-sm font-medium'>M. Irung</span>
                </div>
                 <div className='flex justify-between items-center'>
                    <span className='text-sm font-medium border rounded px-2 py-1 bg-background'>B. Ng</span>
                     <Image src="https://i.pravatar.cc/40?img=3" width={32} height={32} alt="avatar" className="rounded-full" />
                </div>
              </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
