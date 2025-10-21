
import React from 'react';

export const HeroGraphic: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 583 558" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g opacity="0.4" filter="url(#filter0_f_1_2)">
            <ellipse cx="291.5" cy="279" rx="191.5" ry="179" fill="url(#paint0_linear_1_2)"></ellipse>
        </g>
        <g filter="url(#filter1_f_1_2)">
            <path d="M228.324 233.916C121.121 210.312 110.113 323.333 134.425 369.757C158.737 416.181 298.57 483.988 393.18 438.163C487.79 392.338 480.932 239.638 411.533 168.046C342.134 96.4533 283.926 150.707 228.324 233.916Z" fill="#3B82F6"></path>
        </g>
        <g filter="url(#filter2_f_1_2)">
            <path d="M370.211 204.095C443.084 153.306 488.082 254.832 468.969 313.238C449.856 371.644 353.948 424.168 281.075 373.379C208.202 322.59 214.339 203.013 260.671 144.175C307.003 85.3375 329.873 231.298 370.211 204.095Z" fill="#8B5CF6"></path>
        </g>
        <defs>
            <filter id="filter0_f_1_2" x="0" y="0" width="583" height="558" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_1_2"></feGaussianBlur>
            </filter>
            <filter id="filter1_f_1_2" x="51" y="74.0019" width="468" height="467.996" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="40" result="effect1_foregroundBlur_1_2"></feGaussianBlur>
            </filter>
            <filter id="filter2_f_1_2" x="146" y="52.0001" width="418" height="413.999" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                <feGaussianBlur stdDeviation="40" result="effect1_foregroundBlur_1_2"></feGaussianBlur>
            </filter>
            <linearGradient id="paint0_linear_1_2" x1="291.5" y1="100" x2="291.5" y2="458" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6D28D9"></stop>
                <stop offset="1" stopColor="#2563EB"></stop>
            </linearGradient>
        </defs>
    </svg>
);
