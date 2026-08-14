'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface ThreeProductCanvasProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  activeFlavor?: 'watermelon' | 'blue-raspberry';
  enableTouchSpin?: boolean;
  onVerticalSwipe?: (direction: 'up' | 'down') => void;
}

interface CanisterModelInnerProps extends ThreeProductCanvasProps {
  userOffsetRef: React.MutableRefObject<number>;
}

function CanisterModel({
  position = [0, 0, 0],
  rotation = [0, Math.PI * 2.5 - 0.25, 0],
  scale = 0.58,
  activeFlavor = 'blue-raspberry',
  userOffsetRef,
}: CanisterModelInnerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetPos = useRef(new THREE.Vector3(...position));

  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null);
  const prevTargetRotY = useRef(rotation[1]);

  // Load real CORNER transparent logo image asset
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const img = new window.Image();
    img.src = '/logo-corner-transparent.png';
    img.onload = () => {
      setLogoImage(img);
    };
  }, []);

  // When base section target rotation changes (round switch), decay user offset back to 0
  useEffect(() => {
    if (Math.abs(rotation[1] - prevTargetRotY.current) > 0.05) {
      prevTargetRotY.current = rotation[1];
      // Reset user offset when section changes so new round converges accurately to its target face
      userOffsetRef.current = 0;
    }
  }, [rotation, userOffsetRef]);

  // Frame loop with smooth lerping & additive user rotation offset
  useFrame((state) => {
    if (!groupRef.current) return;

    // Smooth lerp position
    targetPos.current.set(...position);
    groupRef.current.position.lerp(targetPos.current, 0.2);

    // Effective target rotation = base section angle + user touch offset
    const effectiveRotY = rotation[1] + userOffsetRef.current;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, rotation[0], 0.15);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, effectiveRotY, 0.15);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, rotation[2], 0.15);

    // Smooth lerp scale
    const currentScale = groupRef.current.scale.x;
    const newScale = THREE.MathUtils.lerp(currentScale, scale, 0.1);
    groupRef.current.scale.set(newScale, newScale, newScale);

    // Subtle idle sine wave floating overlay
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y += Math.sin(t * 1.5) * 0.002;
  });

  // Generate high-resolution 2D Canvas label texture
  const labelTexture = useMemo(() => {
    if (typeof window === 'undefined') return null;

    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    if (!ctx) return null;

    // 1. Base Canister Texture - Matte Black with fine grain
    ctx.fillStyle = '#0F0F0F';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#181818';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.height; i += 6) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    const accentColor = activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF';

    // 2. FRONT FACE BRANDING (Centered at frontX = 1536)
    const frontX = 1536;

    if (logoImage) {
      ctx.save();
      ctx.drawImage(logoImage, frontX - 260, 100, 520, 210);
      ctx.restore();
    } else {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(frontX - 120, 210);
      ctx.quadraticCurveTo(frontX, 130, frontX + 120, 210);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 95px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CORNER', frontX, 290);
    }

    ctx.fillStyle = '#00AEEF';
    ctx.font = '700 32px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('— H Y D R A T I O N —', frontX, 335);

    ctx.fillStyle = '#D6D6D6';
    ctx.font = '600 22px Montserrat, sans-serif';
    ctx.fillText('WINNING IS DONE BETWEEN ROUNDS.', frontX, 375);

    // Category Band
    const bandY = 410;
    const bandHeight = 70;

    ctx.fillStyle = activeFlavor === 'watermelon' ? 'rgba(57, 181, 74, 0.18)' : 'rgba(0, 123, 255, 0.18)';
    ctx.fillRect(frontX - 420, bandY, 840, bandHeight);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(frontX - 420, bandY, 840, bandHeight);

    ctx.fillStyle = accentColor;
    ctx.font = '900 34px Montserrat, sans-serif';
    ctx.fillText('ELECTROLYTE DRINK MIX', frontX, bandY + 48);

    // 3 Clinical Science Icons Row
    const iconY = 540;
    const colSpacing = 240;

    ctx.strokeStyle = '#2F2F2F';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(frontX - 120, iconY - 30);
    ctx.lineTo(frontX - 120, iconY + 70);
    ctx.moveTo(frontX + 120, iconY - 30);
    ctx.lineTo(frontX + 120, iconY + 70);
    ctx.stroke();

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(frontX - colSpacing, iconY - 10, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px Montserrat, sans-serif';
    ctx.fillText('PRECISION', frontX - colSpacing, iconY + 32);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText('HYDRATION', frontX - colSpacing, iconY + 56);

    ctx.strokeStyle = accentColor;
    ctx.beginPath();
    ctx.arc(frontX, iconY - 10, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px Montserrat, sans-serif';
    ctx.fillText('OPTIMAL', frontX, iconY + 32);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText('ELECTROLYTES', frontX, iconY + 56);

    ctx.strokeStyle = accentColor;
    ctx.beginPath();
    ctx.arc(frontX + colSpacing, iconY - 10, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px Montserrat, sans-serif';
    ctx.fillText('PERFORMANCE', frontX + colSpacing, iconY + 32);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText('RECOVERY', frontX + colSpacing, iconY + 56);

    // Main Flavor Headline
    const flavorY = 710;
    ctx.fillStyle = accentColor;
    ctx.font = '900 48px Montserrat, sans-serif';
    const flavorTitle = activeFlavor === 'watermelon' ? 'WATERMELON & MINT' : 'BLUE RASPBERRY';
    ctx.fillText(flavorTitle, frontX, flavorY);

    ctx.fillStyle = '#8A8A8A';
    ctx.font = '700 22px Montserrat, sans-serif';
    ctx.fillText('NATURALLY FLAVORED', frontX, flavorY + 36);

    // Bottom Specs Footer Row
    const footerY = 850;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 52px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('30', frontX - 320, footerY);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '700 20px Montserrat, sans-serif';
    ctx.fillText('SERVINGS', frontX - 320, footerY + 28);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px Montserrat, sans-serif';
    ctx.fillText('DIETARY SUPPLEMENT', frontX, footerY - 10);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText('NET WT. 15.2 OZ (432g)', frontX, footerY + 18);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(frontX + 240, footerY - 35, 160, 75);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 18px Montserrat, sans-serif';
    ctx.fillText('INFORMED', frontX + 320, footerY - 12);
    ctx.fillStyle = accentColor;
    ctx.font = '900 22px Montserrat, sans-serif';
    ctx.fillText('SPORT', frontX + 320, footerY + 10);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText('WE TEST - YOU TRUST', frontX + 320, footerY + 28);

    // 3. BACK FACE BRANDING (Centered at backX = 512)
    const backX = 512;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 48px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CLINICAL NUTRITION FACTS', backX, 180);

    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 3;
    ctx.strokeRect(backX - 300, 220, 600, 520);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px Inter, sans-serif';
    ctx.fillText('Serving Size: 1 Scoop (14.4g)', backX, 270);

    ctx.fillStyle = '#2A2A2A';
    ctx.fillRect(backX - 280, 290, 560, 4);

    const rows = [
      ['Sodium (as Pink Himalayan Salt)', '500 mg', '22%'],
      ['Potassium (as Citrate)', '200 mg', '4%'],
      ['Magnesium (as Glycinate)', '60 mg', '14%'],
      ['Zinc (as Picolinate)', '5 mg', '45%'],
      ['L-Theanine Nootropic', '100 mg', '**'],
      ['Organic Green Coffee Caffeine', '80 mg', '**'],
      ['Zero Sugar / Calories', '0 kcal', '0%'],
    ];

    rows.forEach((row, idx) => {
      const rowY = 340 + idx * 52;
      ctx.fillStyle = '#D6D6D6';
      ctx.font = '500 22px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(row[0], backX - 270, rowY);

      ctx.textAlign = 'right';
      ctx.fillText(row[1], backX + 150, rowY);
      ctx.fillText(row[2], backX + 270, rowY);

      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(backX - 270, rowY + 12);
      ctx.lineTo(backX + 270, rowY + 12);
      ctx.stroke();
    });

    ctx.fillStyle = '#8A8A8A';
    ctx.font = '500 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MANUFACTURED IN AN INFORMED SPORT CERTIFIED FACILITY', backX, 810);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.needsUpdate = true;
    return texture;
  }, [activeFlavor, logoImage]);

  return (
    <group ref={groupRef}>
      {/* Metallic Top Rim / Joint Ring */}
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[1.26, 1.26, 0.06, 64]} />
        <meshStandardMaterial metalness={0.9} roughness={0.15} color="#D0D0D0" />
      </mesh>

      {/* Main Canister Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 3.2, 64]} />
        <meshPhysicalMaterial
          roughness={0.55}
          metalness={0.15}
          clearcoat={0.12}
          clearcoatRoughness={0.2}
          map={labelTexture || undefined}
          color="#FFFFFF"
        />
      </mesh>

      {/* Ribbed Matte-Black Cap / Lid */}
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[1.28, 1.28, 0.45, 64]} />
        <meshPhysicalMaterial roughness={0.75} metalness={0.05} clearcoat={0.05} color="#0B0B0B" />
      </mesh>

      {/* Lid Cap Top Bevel Ring */}
      <mesh position={[0, 2.08, 0]}>
        <cylinderGeometry args={[1.23, 1.27, 0.04, 64]} />
        <meshStandardMaterial metalness={0.8} roughness={0.2} color="#1A1A1A" />
      </mesh>

      {/* Canister Metallic Base Rim */}
      <mesh position={[0, -1.62, 0]}>
        <cylinderGeometry args={[1.19, 1.23, 0.08, 64]} />
        <meshStandardMaterial metalness={0.85} roughness={0.2} color="#777777" />
      </mesh>
    </group>
  );
}

export default function ThreeProductCanvas({
  position = [0, 0, 0],
  rotation = [0, Math.PI * 2.5 - 0.25, 0],
  scale = 0.58,
  activeFlavor = 'watermelon',
  enableTouchSpin = false,
  onVerticalSwipe,
}: ThreeProductCanvasProps) {
  const userOffsetRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);

  // Touch gesture handlers for manual rotation & vertical round swipe fallback
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!enableTouchSpin) return;
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    lastXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!enableTouchSpin || !isDraggingRef.current) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - lastXRef.current;
    const totalDeltaX = currentX - startXRef.current;
    const totalDeltaY = currentY - startYRef.current;

    // If horizontal dragging, update canister spin and stop event from triggering vertical scrolls
    if (Math.abs(totalDeltaX) > Math.abs(totalDeltaY)) {
      userOffsetRef.current += deltaX * 0.009;
      lastXRef.current = currentX;
      e.stopPropagation();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!enableTouchSpin) return;
    if (isDraggingRef.current && e.changedTouches.length > 0) {
      const endY = e.changedTouches[0].clientY;
      const endX = e.changedTouches[0].clientX;
      const diffY = startYRef.current - endY;
      const diffX = startXRef.current - endX;

      // If vertical drag movement was dominant over horizontal drag, trigger round transition
      if (Math.abs(diffY) > 35 && Math.abs(diffY) > Math.abs(diffX) && onVerticalSwipe) {
        onVerticalSwipe(diffY > 0 ? 'up' : 'down');
      }
    }
    isDraggingRef.current = false;
  };

  // Mouse drag fallback for desktop / touch emulators
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!enableTouchSpin) return;
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!enableTouchSpin || !isDraggingRef.current) return;
    const deltaX = e.clientX - lastXRef.current;
    userOffsetRef.current += deltaX * 0.009;
    lastXRef.current = e.clientX;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className={`w-full h-full relative ${
        enableTouchSpin ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
      style={{ touchAction: enableTouchSpin ? 'pan-y' : 'auto' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="w-full h-full bg-transparent"
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 5]} intensity={2.4} castShadow />
        <directionalLight position={[-5, 4, -3]} intensity={0.9} color="#FFFFFF" />
        <pointLight position={[3, -2, 4]} intensity={1.5} color="#00AEEF" />
        <pointLight
          position={[-4, 3, -2]}
          intensity={1.2}
          color={activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF'}
        />

        <CanisterModel
          position={position}
          rotation={rotation}
          scale={scale}
          activeFlavor={activeFlavor}
          userOffsetRef={userOffsetRef}
        />
      </Canvas>
    </div>
  );
}
