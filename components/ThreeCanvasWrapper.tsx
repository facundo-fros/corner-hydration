'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { ThreeProductCanvasProps } from './ThreeProductCanvas';

// Dynamic import with SSR disabled for WebGL safety
const ThreeProductCanvas = dynamic(() => import('./ThreeProductCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[450px] flex flex-col items-center justify-center border border-dashed border-[#2A2A2A] bg-transparent p-8 rounded-none">
      <div className="w-12 h-12 border-2 border-[#00AEEF] border-t-transparent animate-spin mb-4 rounded-none" />
      <span className="text-xs font-mono text-[#00AEEF] uppercase tracking-widest">
        INITIALIZING 3D CANVAS...
      </span>
    </div>
  ),
});

export default function ThreeCanvasWrapper(props: ThreeProductCanvasProps) {
  return <ThreeProductCanvas {...props} />;
}
