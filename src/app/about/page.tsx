
'use client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowUp, Settings, HelpCircle, Target, Play, Plus, Signature, Sparkles, Globe } from 'lucide-react'
import HomeHeader from '../header'
import { Footer } from '@/components/ui/footer-section'
import { FeaturesSectionWithHoverEffects } from '@/components/blocks/feature-section-with-hover-effects'
import dynamic from 'next/dynamic'

const ClientFeedback = dynamic(() => import('@/components/sections/client-feedback'), { loading: () => null });
const FaqSection = dynamic(() => import('@/components/sections/faq-section'), { loading: () => null });
const NewsletterSection = dynamic(() => import('@/components/ui/newsletter-section').then(mod => mod.NewsletterSection), { loading: () => null });


const MESCHAC_AVATAR = 'https://avatars.githubusercontent.com/u/47919550?v=4'
const BERNARD_AVATAR = 'https://avatars.githubusercontent.com/u/31113941?v=4'
const THEO_AVATAR = 'https://avatars.githubusercontent.com/u/68236786?v=4'
const GLODIE_AVATAR = 'https://avatars.githubusercontent.com/u/99137927?v=4'

export default function FeaturesSection() {
    return (
        <div className="relative dark:bg-black bg-white">
             <div className="absolute inset-0 -z-10 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="absolute inset-0 top-0 left-0 -z-10 h-full w-full bg-gradient-to-b dark:from-[#050505] from-white from-0% via-transparent via-40% to-transparent to-100%"></div>
                <div className="pointer-events-none absolute inset-0 -z-10 flex w-screen justify-end [mask-image:radial-gradient(transparent_5%,white)]">
                    <svg
                        width="1512"
                        height="1714"
                        viewBox="0 0 1512 1714"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2 "
                    >
                        <g clipPath="url(#clip0_143_13)">
                            <g filter="url(#filter0_f_143_13)">
                                <path
                                    d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                                    fill="white"
                                    fillOpacity="0.15"
                                ></path>
                            </g>
                        </g>
                        <defs>
                            <filter
                                id="filter0_f_143_13"
                                x="-595.645"
                                y="38"
                                width="1902.26"
                                height="1213.13"
                                filterUnits="userSpaceOnUse"
                                colorInterpolationFilters="sRGB"
                            >
                                <feFlood
                                    floodOpacity="0"
                                    result="BackgroundImageFix"
                                ></feFlood>
                                <feBlend
                                    mode="normal"
                                    in="SourceGraphic"
                                    in2="BackgroundImageFix"
                                    result="shape"
                                ></feBlend>
                                <feGaussianBlur
                                    stdDeviation="64"
                                    result="effect1_foregroundBlur_143_13"
                                ></feGaussianBlur>
                            </filter>
                            <clipPath id="clip0_143_13">
                                <rect width="1512" height="1714" fill="white"></rect>
                            </clipPath>
                        </defs>
                    </svg>
                </div>
            <HomeHeader />
            <div className="relative">
                <section>
                    <div className="py-24 pt-36 sm:pt-48">
                        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div>
                                <h2 className="text-foreground max-w-3xl text-balance text-4xl sm:text-5xl font-semibold">About Vnhax: Pioneering Gaming Performance</h2>
                            </div>
                            <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <Card
                                    variant="soft"
                                    className="overflow-hidden p-6">
                                    <Target className="text-primary size-5" />
                                    <h3 className="text-foreground mt-5 text-lg font-semibold">Unmatched Game Performance</h3>
                                    <p className="text-muted-foreground mt-3 text-balance">Our tools optimize your system's resources to deliver maximum FPS and a lag-free gaming experience.</p>

                                    <MeetingIllustration />
                                </Card>

                                <Card
                                    variant="soft"
                                    className="group overflow-hidden px-6 pt-6">
                                    <Settings className="text-primary size-5" />
                                    <h3 className="text-foreground mt-5 text-lg font-semibold">Easy Setup</h3>
                                    <p className="text-muted-foreground mt-3 text-balance">Get started in minutes. Our intuitive setup process makes it simple to install and configure our tools.</p>

                                    <CodeReviewIllustration />
                                </Card>
                                <Card
                                    variant="soft"
                                    className="group overflow-hidden px-6 pt-6">
                                    <Sparkles className="text-primary size-5" />
                                    <h3 className="text-foreground mt-5 text-lg font-semibold">Assistance and Support</h3>
                                    <p className="text-muted-foreground mt-3 text-balance">Our dedicated support team is available to assist you with any questions or issues you may have.</p>

                                    <div className="mask-b-from-50 -mx-2 -mt-2 px-2 pt-2">
                                        <AIAssistantIllustration />
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                </section>
                <FeaturesSectionWithHoverEffects />
                 <section className="w-full">
                    <ClientFeedback />
                </section>
                <FaqSection />
                <NewsletterSection />
                <Footer />
            </div>
        </div>
    )
}

const MeetingIllustration = () => {
    return (
        <Card
            aria-hidden
            className="mt-9 aspect-video p-4">
            <div className="relative hidden h-fit">
                <div className="absolute -left-1.5 bottom-1.5 rounded-md border-t border-red-700 bg-red-500 px-1 py-px text-[10px] font-medium text-white shadow-md shadow-red-500/35">PDF</div>
                <div className="h-10 w-8 rounded-md border bg-gradient-to-b from-zinc-100 to-zinc-200"></div>
            </div>
            <div className="mb-0.5 text-sm font-semibold">AI Strategy Meeting</div>
            <div className="mb-4 flex gap-2 text-sm">
                <span className="text-muted-foreground">2pm - 4:00 am</span>
            </div>
            <div className="mb-2 flex -space-x-1.5">
                <div className="flex -space-x-1.5">
                    {[
                        { src: MESCHAC_AVATAR, alt: 'Méschac Irung' },
                        { src: BERNARD_AVATAR, alt: 'Bernard Ngandu' },
                        { src: THEO_AVATAR, alt: 'Théo Balick' },
                        { src: GLODIE_AVATAR, alt: 'Glodie Lukose' },
                    ].map((avatar, index) => (
                        <div
                            key={index}
                            className="bg-background size-7 rounded-full border p-0.5 shadow shadow-zinc-950/5">
                            <img
                                className="aspect-square rounded-full object-cover"
                                src={avatar.src}
                                alt={avatar.alt}
                                height="460"
                                width="460"
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className="text-muted-foreground text-sm font-medium">ML Pipeline Discussion</div>
        </Card>
    )
}

const CodeReviewIllustration = () => {
    return (
        <div
            aria-hidden
            className="relative mt-6">
            <Card className="aspect-video w-4/5 translate-y-4 p-3 transition-transform duration-200 ease-in-out group-hover:-rotate-3">
                <div className="mb-3 flex items-center gap-2">
                    <div className="bg-background size-6 rounded-full border p-0.5 shadow shadow-zinc-950/5">
                        <img
                            className="aspect-square rounded-full object-cover"
                            src={MESCHAC_AVATAR}
                            alt="M Irung"
                            height="460"
                            width="460"
                        />
                    </div>
                    <span className="text-muted-foreground text-sm font-medium">Méschac Irung</span>

                    <span className="text-muted-foreground/75 text-xs">2m</span>
                </div>

                <div className="ml-8 space-y-2">
                    <div className="bg-foreground/10 h-2 rounded-full"></div>
                    <div className="bg-foreground/10 h-2 w-3/5 rounded-full"></div>
                    <div className="bg-foreground/10 h-2 w-1/2 rounded-full"></div>
                </div>

                <Signature className="ml-8 mt-3 size-5" />
            </Card>
            <Card className="aspect-3/5 absolute -top-4 right-0 flex w-2/5 translate-y-4 p-2 transition-transform duration-200 ease-in-out group-hover:rotate-3">
                <div className="bg-foreground/5 m-auto flex size-10 rounded-full">
                    <Play className="fill-foreground/50 stroke-foreground/50 m-auto size-4" />
                </div>
            </Card>
        </div>
    )
}

const AIAssistantIllustration = () => {
    return (
        <Card
            aria-hidden
            className="mt-6 aspect-video translate-y-4 p-4 pb-6 transition-transform duration-200 group-hover:translate-y-0">
            <div className="w-fit">
                <Sparkles className="size-3.5 fill-purple-300 stroke-purple-300" />
                <p className="mt-2 line-clamp-2 text-sm">How can I optimize my neural network to reduce inference time while maintaining accuracy?</p>
            </div>
            <div className="bg-foreground/5 -mx-3 -mb-3 mt-3 space-y-3 rounded-lg p-3">
                <div className="text-muted-foreground text-sm">Ask AI Assistant</div>

                <div className="flex justify-between">
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-7 rounded-2xl bg-transparent shadow-none">
                            <Plus />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-7 rounded-2xl bg-transparent shadow-none">
                            <Globe />
                        </Button>
                    </div>

                    <Button
                        size="icon"
                        className="size-7 rounded-2xl bg-black">
                        <ArrowUp strokeWidth={3} />
                    </Button>
                </div>
            </div>
        </Card>
    )
}

    

    

    