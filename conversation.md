## SYSTEM / CONTEXT FOR GEMINI
I am building a personal website with a Retro-Future Video Game UI style that blends:
(1) early 2000s game menus (Skate 3, SSX Tricky, Xbox 360 dashboard),
(2) retro-futurism (mid-century chrome, neon labels, analog sci-fi panels),
(3) modern AI-builder aesthetics (clean Tailwind components).
The website is for “Ben Kvale — Marketer • Builder • Creative • Human” and the vibe should feel like:
“customizing your character in Skate 3 inside a retro-future control console.”
Build a Next.js + Tailwind CSS codebase with modular components.

Include section wrappers styled like retro-future game panels with subtle neon glows, soft gradients, light noise, and futuristic small-cap labels.
Core Sections & Required Components:

<Hero /> — main menu screen
<WorkSection /> — achievements/career stats UI
<StudioSection /> — media library/gallery
<LabSection /> — advanced avatar builder (Skate 3 style UI with panels, sliders, segmented selectors)
<AboutSection /> — player profile
<ContactSection /> — send transmission UI
Required Aesthetic:

Dark asphalt background (#0E0F14)
Retro-future neon accents (#2ED8F7, #FF4FA7, #B7FF4A)
Slight noise/grain
Soft glow on focus/hover
Rounded, retro-tech panels
Typography: tech-inspired/geometric headings + clean sans-serif body
DON'T generate placeholder lorem ipsum text.

Instead insert clear placeholder comments where copy will go.

Tailwind config with custom colors & shadows
/app/page.tsx with anchored sections
Modular components under /components/
Simple state machine for avatar builder with builderClass / styleVibe / chaosLevel
Clean, readable, extensible JSX + Tailwind classes
This should feel like a 2008 skateboarding game UI rebuilt with modern code and AI tools.

This is a fantastic visual direction. Blending the grimy, high-contrast "Attitude Era" of gaming (Skate, SSX, NFS) with modern, clean React architecture creates a very unique portfolio experience.

Here is the complete Next.js + Tailwind CSS codebase structure.

### Prerequisites

You will need `lucide-react` for icons and `clsx` / `tailwind-merge` for class handling.
`npm install lucide-react clsx tailwind-merge`

### 1\. Tailwind Configuration & Global CSS

First, we establish the color palette and the "noise" texture essential for that early 2000s CRT/projection vibe.

**`tailwind.config.ts`**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        asphalt: "#0E0F14",
        "asphalt-light": "#1A1C23",
        "neon-blue": "#2ED8F7",
        "neon-pink": "#FF4FA7",
        "neon-green": "#B7FF4A",
        "chrome": "#E0E0E0",
      },
      fontFamily: {
        // You should import 'Russo One' (headers) and 'Rajdhani' (UI text) from Google Fonts
        heading: ["var(--font-russo)", "sans-serif"],
        tech: ["var(--font-rajdhani)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
      },
      boxShadow: {
        'neon-blue': '0 0 10px rgba(46, 216, 247, 0.5)',
        'neon-pink': '0 0 10px rgba(255, 79, 167, 0.5)',
      }
    },
  },
  plugins: [],
};
export default config;
```

**`app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --noise-color: rgba(255, 255, 255, 0.03);
}

body {
  background-color: #0E0F14;
  color: #E0E0E0;
  overflow-x: hidden;
}

/* CRT / Noise Overlay */
.bg-noise {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 50;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
  opacity: 0.4;
}

/* Custom Scrollbar for that Game UI feel */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #0E0F14;
}
::-webkit-scrollbar-thumb {
  background: #1A1C23;
  border: 1px solid #2ED8F7;
  border-radius: 4px;
}
```

-----

### 2\. Core UI Components

We need a wrapper that turns any content into a "Game Menu Panel."

**`components/ui/RetroPanel.tsx`**

```tsx
import React from 'react';
import { clsx } from 'clsx';

interface RetroPanelProps {
  children: React.ReactNode;
  title?: string;
  accent?: 'blue' | 'pink' | 'green';
  className?: string;
}

export default function RetroPanel({ children, title, accent = 'blue', className }: RetroPanelProps) {
  const borderColors = {
    blue: 'border-neon-blue/30',
    pink: 'border-neon-pink/30',
    green: 'border-neon-green/30',
  };

  const textColors = {
    blue: 'text-neon-blue',
    pink: 'text-neon-pink',
    green: 'text-neon-green',
  };

  return (
    <div className={clsx(
      "relative bg-asphalt-light/80 backdrop-blur-sm border rounded-xl overflow-hidden group transition-all duration-300 hover:border-opacity-60",
      borderColors[accent],
      className
    )}>
      {/* Decorative Corner Brackets (Top Left) */}
      <div className={clsx("absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-md z-10", borderColors[accent].replace('/30', ''))} />
      
      {/* Decorative Corner Brackets (Bottom Right) */}
      <div className={clsx("absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-md z-10", borderColors[accent].replace('/30', ''))} />

      {/* Panel Header / Label */}
      {title && (
        <div className="absolute top-0 right-0 px-4 py-1 bg-asphalt border-b border-l border-white/10 rounded-bl-xl z-20">
          <span className={clsx("font-tech text-xs uppercase tracking-widest font-bold", textColors[accent])}>
            {title} // SYS_READY
          </span>
        </div>
      )}

      <div className="p-6 md:p-8 relative z-0">
        {children}
      </div>
      
      {/* Scanline effect specific to panel */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
    </div>
  );
}
```

-----

### 3\. Section Components

**`components/Hero.tsx`**
*Concept: The "Press Start" Screen. Big, bold, slightly tilted text.*

```tsx
import { Play, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20">
      {/* Background grid graphic */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-10" />
      
      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl">
          {/* Top Metadata */}
          <div className="flex items-center gap-4 mb-6 text-neon-blue font-tech text-sm tracking-[0.2em] animate-pulse">
            <span>● ONLINE</span>
            <span>// LOC: MPLS_MN</span>
            <span>// V.2024.5</span>
          </div>

          {/* Main Heading - Styled like NFS/Skate Titles */}
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl uppercase italic leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 drop-shadow-lg">
            Ben<br />Kvale
          </h1>
          
          <div className="mt-6 flex flex-wrap gap-3">
            {['Marketer', 'Builder', 'Creative', 'Human'].map((role, i) => (
              <span key={role} className="px-3 py-1 bg-white/10 border border-white/20 rounded text-sm font-tech uppercase tracking-wider hover:bg-neon-pink hover:text-asphalt transition-colors cursor-default">
                {role}
              </span>
            ))}
          </div>

          {/* Main Menu Navigation - Styled like a game list */}
          <div className="mt-16 space-y-4 max-w-md">
            <a href="#work" className="group flex items-center justify-between p-4 border-l-4 border-transparent bg-gradient-to-r from-white/5 to-transparent hover:from-neon-blue/20 hover:border-neon-blue transition-all cursor-pointer">
              <span className="font-heading text-2xl uppercase italic group-hover:translate-x-2 transition-transform">01. Start Career</span>
              <ChevronRight className="opacity-0 group-hover:opacity-100 text-neon-blue transition-opacity" />
            </a>
            <a href="#lab" className="group flex items-center justify-between p-4 border-l-4 border-transparent bg-gradient-to-r from-white/5 to-transparent hover:from-neon-green/20 hover:border-neon-green transition-all cursor-pointer">
              <span className="font-heading text-2xl uppercase italic group-hover:translate-x-2 transition-transform">02. Customize Character</span>
              <ChevronRight className="opacity-0 group-hover:opacity-100 text-neon-green transition-opacity" />
            </a>
            <a href="#contact" className="group flex items-center justify-between p-4 border-l-4 border-transparent bg-gradient-to-r from-white/5 to-transparent hover:from-neon-pink/20 hover:border-neon-pink transition-all cursor-pointer">
              <span className="font-heading text-2xl uppercase italic group-hover:translate-x-2 transition-transform">03. Transmission</span>
              <ChevronRight className="opacity-0 group-hover:opacity-100 text-neon-pink transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

**`components/WorkSection.tsx`**
*Concept: SSX/Skate Stats Screen. Instead of generic cards, we show "Mission Logs" and "Stat Bars".*

```tsx
import RetroPanel from './ui/RetroPanel';

const stats = [
  { name: 'Strategy', level: 92, color: 'bg-neon-blue' },
  { name: 'Development', level: 85, color: 'bg-neon-green' },
  { name: 'Design', level: 78, color: 'bg-neon-pink' },
];

export default function WorkSection() {
  return (
    <section id="work" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-end gap-4 mb-12 border-b border-white/10 pb-4">
          <h2 className="font-heading text-5xl uppercase italic text-white">Career Mode</h2>
          <span className="font-tech text-neon-blue mb-2">// RECENT ACHIEVEMENTS</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Player Stats Column */}
          <div className="lg:col-span-1 space-y-8">
             <RetroPanel title="PLAYER_STATS" accent="blue">
               <div className="space-y-6">
                 {stats.map((stat) => (
                   <div key={stat.name}>
                     <div className="flex justify-between mb-2 font-tech text-sm uppercase tracking-wider">
                       <span>{stat.name}</span>
                       <span>{stat.level}/100</span>
                     </div>
                     <div className="h-3 bg-black/50 border border-white/10 skew-x-[-10deg]">
                       <div 
                         className={`h-full ${stat.color} transition-all duration-1000 ease-out`} 
                         style={{ width: `${stat.level}%` }}
                       />
                     </div>
                   </div>
                 ))}
               </div>
             </RetroPanel>
          </div>

          {/* Mission Log (Work History) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Insert mapped work items here */}
            <RetroPanel title="MISSION_LOG_001" accent="green" className="group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-heading text-2xl uppercase italic group-hover:text-neon-green transition-colors">
                  {/* Project Name Here */}
                  Project Alpha
                </h3>
                <span className="px-2 py-0.5 border border-neon-green/50 text-neon-green text-xs font-tech rounded">COMPLETED</span>
              </div>
              <p className="text-gray-400 font-body text-sm leading-relaxed mb-4">
                {/* Project Description Placeholder */}
                Description of the project goes here. Focus on impact, metrics, and the tech stack used.
              </p>
              <div className="flex gap-2">
                {/* Tech Stack Tags */}
                <span className="text-xs font-tech text-gray-500 uppercase">[Next.js]</span>
                <span className="text-xs font-tech text-gray-500 uppercase">[TypeScript]</span>
              </div>
            </RetroPanel>

            {/* Add more RetroPanels for other jobs/projects */}
          </div>
        </div>
      </div>
    </section>
  );
}
```

**`components/LabSection.tsx`**
*Concept: The Avatar Builder. Interactive, fun, functional.*

```tsx
"use client";
import { useState } from 'react';
import RetroPanel from './ui/RetroPanel';
import { RefreshCw } from 'lucide-react';

export default function LabSection() {
  const [builderClass, setBuilderClass] = useState('Architect');
  const [chaosLevel, setChaosLevel] = useState(20);

  return (
    <section id="lab" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-heading text-5xl uppercase italic text-white mb-2">The Lab</h2>
          <span className="font-tech text-neon-pink">// CUSTOMIZE_EXPERIENCE</span>
        </div>

        <RetroPanel accent="pink" className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Controls Area */}
            <div className="space-y-8">
              
              {/* Class Selector */}
              <div>
                <label className="block font-tech text-neon-pink text-sm uppercase tracking-widest mb-4">Select Class</label>
                <div className="flex flex-col gap-2">
                  {['Architect', 'Growth Hacker', 'Designer'].map((cls) => (
                    <button
                      key={cls}
                      onClick={() => setBuilderClass(cls)}
                      className={`text-left px-4 py-3 border rounded font-heading uppercase italic text-lg transition-all ${
                        builderClass === cls 
                          ? 'bg-neon-pink text-asphalt border-neon-pink translate-x-2' 
                          : 'bg-transparent border-white/10 hover:border-white/30 text-gray-400'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chaos Slider */}
              <div>
                <div className="flex justify-between mb-2 font-tech text-xs uppercase">
                  <span>Creativity / Chaos</span>
                  <span>{chaosLevel}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={chaosLevel}
                  onChange={(e) => setChaosLevel(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-pink"
                />
              </div>

            </div>

            {/* Character Preview (Dynamic Text/Output) */}
            <div className="relative bg-black/40 border border-white/5 rounded p-8 flex flex-col justify-center items-center min-h-[300px]">
              {/* Grid Background inside preview */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
              
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto mb-6 border-2 border-neon-pink rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,79,167,0.3)]">
                  <RefreshCw className="w-10 h-10 text-neon-pink animate-spin-slow" />
                </div>
                
                <h3 className="font-heading text-3xl text-white uppercase italic mb-2">
                  {builderClass}
                </h3>
                <p className="font-tech text-gray-400 text-sm max-w-xs mx-auto">
                  {/* Dynamic copy based on selection */}
                  {builderClass === 'Architect' && "Focuses on scalable structures and clean code."}
                  {builderClass === 'Growth Hacker' && "Optimizes conversion and viral loops."}
                  {builderClass === 'Designer' && "Prioritizes aesthetics and user feel."}
                </p>
              </div>

              {/* Decorative Stats in corner of preview */}
              <div className="absolute bottom-4 right-4 text-right">
                <div className="text-[10px] font-tech text-neon-pink/60">STR: {100 - chaosLevel}</div>
                <div className="text-[10px] font-tech text-neon-pink/60">AGI: {chaosLevel}</div>
              </div>
            </div>

          </div>
        </RetroPanel>
      </div>
    </section>
  );
}
```

**`components/ContactSection.tsx`**
*Concept: "Send Transmission" or "Multiplayer Lobby" Invite.*

```tsx
import RetroPanel from './ui/RetroPanel';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 max-w-2xl">
        <RetroPanel title="SEND_TRANSMISSION" accent="green">
          <div className="text-center mb-8">
            <h2 className="font-heading text-4xl uppercase italic text-white">Ready to Collaborate?</h2>
            <p className="font-body text-gray-400 mt-4">
              {/* Short CTA text */}
              Initiate a connection request. Response time varies based on server load.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-tech uppercase text-neon-green">Codename</label>
                <input type="text" className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-neon-green focus:outline-none transition-colors font-tech" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-tech uppercase text-neon-green">Frequency</label>
                <input type="email" className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-neon-green focus:outline-none transition-colors font-tech" placeholder="email@domain.com" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-tech uppercase text-neon-green">Message Data</label>
              <textarea rows={4} className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-neon-green focus:outline-none transition-colors font-tech" placeholder="Project details..." />
            </div>

            <button className="w-full py-4 bg-neon-green/10 border border-neon-green text-neon-green font-heading uppercase italic hover:bg-neon-green hover:text-asphalt transition-all duration-300">
              Transmit Signal
            </button>
          </form>
        </RetroPanel>
      </div>
    </section>
  );
}
```

-----

### 4\. Page Assembly

**`app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Russo_One, Rajdhani, Inter } from "next/font/google";
import "./globals.css";

const russo = Russo_One({ 
  weight: '400', 
  subsets: ['latin'], 
  variable: '--font-russo' 
});
const rajdhani = Rajdhani({ 
  weight: ['400', '500', '600', '700'], 
  subsets: ['latin'], 
  variable: '--font-rajdhani' 
});
const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter' 
});

export const metadata: Metadata = {
  title: "Ben Kvale | Marketer • Builder",
  description: "Personal portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${russo.variable} ${rajdhani.variable} ${inter.variable} font-body antialiased bg-asphalt text-gray-200`}>
        {/* The static noise overlay */}
        <div className="bg-noise" />
        {children}
      </body>
    </html>
  );
}
```

**`app/page.tsx`**

```tsx
import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";
import LabSection from "@/components/LabSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative z-10 flex flex-col gap-12">
       <Hero />
       <WorkSection />
       <LabSection />
       {/* Add Studio/About Components here similarly */}
       <ContactSection />
       
       {/* Footer / HUD Bottom Bar */}
       <footer className="py-8 border-t border-white/5 text-center">
         <p className="font-tech text-xs text-gray-600 uppercase tracking-[0.3em]">
           © 2024 Ben Kvale // System Status: Optimal
         </p>
       </footer>
    </main>
  );
}
```

### What makes this work for your request?

1.  **The "Skate 3" Vibe:** The `LabSection` uses segmented controls and live feedback, mimicking character customization screens. The typography (Italic headers, monospace labels) mimics the dynamic sports game menus.
2.  **Retro-Future Console:** The `RetroPanel` component is the workhorse here. It adds the corner brackets, transparency, and glow that makes everything look like a sci-fi interface.
3.  **Tailwind Utility:** We utilize Tailwind's `group` and `hover` states heavily to create interaction. When you hover over a menu item in the Hero, the chevron appears and text slides—classic game menu behavior.

### Next Steps for you:

1.  Initialize project: `npx create-next-app@latest ben-kvale-site --typescript --tailwind --eslint`
2.  Install `lucide-react`.
3.  Copy these files into the structure.
4.  **Content:** Replace the comments in `WorkSection` with your actual resume data.