"use client";

import React from 'react';

const VnhaxTextSvg = () => {
    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 800 200"
                xmlns="http://www.w3.org/2000/svg"
                className="max-w-4xl"
            >
                <defs>
                    <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" className="fill-muted-foreground/30" />
                    </pattern>
                </defs>

                <rect width="100%" height="100%" fill="url(#dot-grid)" />

                <g className="stroke-primary" strokeWidth="2" fill="none">
                    {/* V */}
                    <path d="M 50 50 L 100 150 L 150 50" />
                    {/* N */}
                    <path d="M 170 150 L 170 50 L 220 150 L 220 50" />
                    {/* H */}
                    <path d="M 240 50 L 240 150 M 290 50 L 290 150 M 240 100 L 290 100" />
                    {/* A */}
                    <path d="M 310 150 L 335 100 L 360 150 M 322 125 L 348 125" />
                    {/* X */}
                    <path d="M 380 50 L 430 150 M 430 50 L 380 150" />
                </g>
            </svg>
        </div>
    );
};

export default VnhaxTextSvg;
