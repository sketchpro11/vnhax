
"use client"

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import React from 'react'

type ProgressiveBlurProps = {
    className?: string
    blurIntensity?: number
    direction?: 'left' | 'right' | 'top' | 'bottom'
}

export function ProgressiveBlur({
    className,
    blurIntensity = 0.5,
    direction = 'left',
}: ProgressiveBlurProps) {
    const getGradient = () => {
        switch (direction) {
            case 'left':
                return `linear-gradient(to left, transparent 0%, black 100%)`
            case 'right':
                return `linear-gradient(to right, transparent 0%, black 100%)`
            case 'top':
                return `linear-gradient(to top, transparent 0%, black 100%)`
            case 'bottom':
                return `linear-gradient(to bottom, transparent 0%, black 100%)`
        }
    }
    return (
        <motion.div
            className={cn('absolute inset-0 z-10', className)}
            style={{
                backdropFilter: `blur(${blurIntensity}px)`,
                WebkitBackdropFilter: `blur(${blurIntensity}px)`,
                maskImage: getGradient(),
                WebkitMaskImage: getGradient(),
            }}
        />
    )
}
