import type { SVGProps } from "react";

export const Icons = {
  Logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: 'hsl(var(--accent))', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" stroke="url(#logo-gradient)" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" stroke="url(#logo-gradient)" strokeOpacity="0.5" />
        <path d="M2 12h20" stroke="url(#logo-gradient)" strokeOpacity="0.5" />
    </svg>
  ),
  gitHub: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
};

export const Logo = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <defs>
                <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
                <radialGradient id="sphere-gradient" cx="35%" cy="35%" r="75%" fx="35%" fy="35%">
                    <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.7" />
                    <stop offset="60%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="hsl(var(--background))" stopOpacity="1" />
                </radialGradient>
                 <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary) / 0.8)" />
                    <stop offset="50%" stopColor="hsl(var(--accent) / 0.8)" />
                    <stop offset="100%" stopColor="hsl(var(--primary) / 0.8)" />
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="url(#sphere-gradient)" stroke="url(#logo-gradient)" strokeWidth="1" />
            <path 
                d="M15 50 A 35 15 0 1 0 85 50 A 35 15 0 1 0 15 50 Z"
                stroke="url(#ring-gradient)"
                strokeWidth="3"
                strokeLinecap="round"
                transform="rotate(-20 50 50)"
            />
             <path 
                d="M50 15 A 15 35 0 1 0 50 85 A 15 35 0 1 0 50 15 Z"
                stroke="url(#ring-gradient)"
                strokeWidth="3"
                strokeLinecap="round"
                transform="rotate(20 50 50)"
            />
        </svg>
    )
};
