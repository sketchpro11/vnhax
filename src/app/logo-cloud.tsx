
"use client";
import Image from 'next/image';
import { InfiniteSlider } from '@/components/motion-primitives/infinite-slider'
import { ProgressiveBlur } from '@/components/motion-primitives/progressive-blur'

export default function LogoCloud() {
    return (
        <section className="bg-transparent overflow-hidden py-16 w-full">
            <div className="group relative m-auto max-w-7xl px-6">
                <div className="flex flex-col items-center md:flex-row">
                    <div className="md:max-w-44 md:border-r md:border-border md:pr-6">
                        <p className="text-end text-sm text-muted-foreground">Powering the best teams</p>
                    </div>
                    <div className="relative py-6 md:w-[calc(100%-11rem)]">
                        <InfiniteSlider
                            speedOnHover={20}
                            speed={40}
                            gap={112}>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-5 w-fit dark:invert"
                                    src="https://cdn.worldvectorlogo.com/logos/nvidia.svg"
                                    alt="Nvidia Logo"
                                    height="20"
                                    width="88"
                                />
                            </div>

                            <div className="flex">
                                <Image
                                    className="mx-auto h-4 w-fit dark:invert"
                                    src="https://www.vectorlogo.zone/logos/github/github-ar21.svg"
                                    alt="Column Logo"
                                    height="16"
                                    width="74"
                                />
                            </div>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-4 w-fit dark:invert"
                                    src="https://www.vectorlogo.zone/logos/github/github-ar21.svg"
                                    alt="GitHub Logo"
                                    height="16"
                                    width="74"
                                />
                            </div>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-5 w-fit dark:invert"
                                    src="https://cdn.worldvectorlogo.com/logos/nike-11.svg"
                                    alt="Nike Logo"
                                    height="20"
                                    width="50"
                                />
                            </div>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-5 w-fit dark:invert"
                                    src="https://cdn.worldvectorlogo.com/logos/lemonsqueezy.svg"
                                    alt="Lemon Squeezy Logo"
                                    height="20"
                                    width="125"
                                />
                            </div>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-4 w-fit dark:invert"
                                    src="https://www.vectorlogo.zone/logos/laravel/laravel-ar21.svg"
                                    alt="Laravel Logo"
                                    height="16"
                                    width="70"
                                />
                            </div>
                            <div className="flex">
                                <Image
                                    className="mx-auto h-7 w-fit dark:invert"
                                    src="https://upload.wikimedia.org/wikipedia/commons/1/13/Lilly_logo_2003.svg"
                                    alt="Lilly Logo"
                                    height="28"
                                    width="60"
                                />
                            </div>

                            <div className="flex">
                                <Image
                                    className="mx-auto h-6 w-fit dark:invert"
                                    src="https://cdn.worldvectorlogo.com/logos/openai-2.svg"
                                    alt="OpenAI Logo"
                                    height="24"
                                    width="96"
                                />
                            </div>
                        </InfiniteSlider>

                        <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-20"></div>
                        <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-20"></div>
                        <ProgressiveBlur
                            className="pointer-events-none absolute left-0 top-0 h-full w-20"
                            direction="left"
                            blurIntensity={1}
                        />
                        <ProgressiveBlur
                            className="pointer-events-none absolute right-0 top-0 h-full w-20"
                            direction="right"
                            blurIntensity={1}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

