'use client';

import dynamic from 'next/dynamic';
import React, { useState, useEffect } from 'react';
import { ThreeProductCanvasProps } from './ThreeProductCanvas';

// Dynamic import with SSR disabled for WebGL safety
const ThreeProductCanvas = dynamic(() => import('./ThreeProductCanvas'), {
  ssr: false,
});

export default function ThreeCanvasWrapper(props: ThreeProductCanvasProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="w-full h-full min-h-[300px] flex items-center justify-center bg-transparent"
        suppressHydrationWarning
      />
    );
  }

  return (
    <div className="w-full h-full bg-transparent" suppressHydrationWarning>
      <ThreeProductCanvas {...props} />
    </div>
  );
}
