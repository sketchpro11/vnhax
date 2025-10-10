
"use client"

import { cn } from '@/lib/utils'
import { motion, useAnimation, useInView, useMotionValue, useSpring } from 'framer-motion'
import React, { useCallback, useEffect, useRef, useState } from 'react'

type InfiniteSliderProps = {
    children: React.ReactNode
    speed?: number
    speedOnHover?: number
    gap?: number
    className?: string
    direction?: 'left' | 'right'
}
export function InfiniteSlider({
    children,
    speed = 40,
    speedOnHover = 20,
    gap = 20,
    className,
    direction = 'left',
}: InfiniteSliderProps) {
    const sliderRef = useRef<HTMLDivElement>(null)
    const isInView = useInView(sliderRef, { once: true })
    const [sliderWidth, setSliderWidth] = useState(0)

    const x = useMotionValue(0)
    const spring = useSpring(x, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    const animationControls = useAnimation()

    const handleResize = useCallback(() => {
        if (sliderRef.current) {
            const childrenWidth = Array.from(sliderRef.current.children).reduce(
                (acc, child) => acc + (child as HTMLElement).offsetWidth,
                0
            )
            setSliderWidth(childrenWidth)
        }
    }, [])

    useEffect(() => {
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [handleResize])

    useEffect(() => {
        if (isInView && sliderWidth > 0) {
            const totalWidth = sliderWidth + (React.Children.count(children) * gap)
            const finalX = direction === 'left' ? -totalWidth : totalWidth;

            animationControls.start({
                x: [0, finalX],
                transition: {
                    ease: 'linear',
                    duration: totalWidth / speed,
                    repeat: Infinity,
                },
            })
        }
    }, [animationControls, isInView, sliderWidth, speed, gap, children, direction])

    const duplicatedChildren = React.Children.map(children, (child, i) => (
        <div
            key={i}
            className="shrink-0"
            style={{ marginRight: `${gap}px` }}>
            {child}
        </div>
    ))

    return (
        <div
            ref={sliderRef}
            className={cn('w-full overflow-hidden', className)}
            onMouseEnter={() => animationControls.stop()}
            onMouseLeave={() => {
                const totalWidth = sliderWidth + (React.Children.count(children) * gap)
                const finalX = direction === 'left' ? -totalWidth : totalWidth;
                animationControls.start({
                    x: [x.get(), finalX],
                    transition: {
                        ease: 'linear',
                        duration: (totalWidth - Math.abs(x.get() % totalWidth)) / speed,
                        repeat: Infinity,
                    },
                })
            }}>
            <motion.div
                className="flex"
                style={{ x: spring }}
                animate={animationControls}>
                <div className="flex" style={{ gap: `${gap}px` }}>{duplicatedChildren}</div>
                <div className="flex" style={{ gap: `${gap}px` }}>{duplicatedChildren}</div>
            </motion.div>
        </div>
    )
}
