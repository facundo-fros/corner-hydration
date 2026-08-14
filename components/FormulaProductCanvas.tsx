'use client';

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FormulaProductCanvasProps {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
}

function FormulaCanisterMesh({
  activeFlavor = 'blue-raspberry',
  manualRotY,
  isDragging,
}: {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
  manualRotY: React.MutableRefObject<number>;
  isDragging: React.MutableRefObject<boolean>;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null);

  // Load real CORNER transparent logo image asset
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const img = new window.Image();
    img.src = '/logo-corner-transparent.png';
    img.onload = () => {
      setLogoImage(img);
    };
  }, []);

  // Frame loop: Continuous automatic rotation when idle + Lerps Y-axis rotation to manualRotY + floating bob
  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Continuous smooth auto-rotation when user is not dragging
    if (!isDragging.current) {
      manualRotY.current += delta * 0.35;
    }

    // Smoothly lerp Y-axis rotation to manualRotY
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      manualRotY.current,
      0.15
    );

    // Subtle idle sine wave floating overlay
    const t = state.clock.getElapsedTime();
    meshRef.current.position.y = -0.3 + Math.sin(t * 1.5) * 0.03;
  });

  // Generate high-resolution 2D Canvas label texture 100% IDENTICAL to ThreeProductCanvas.tsx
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

    // A. Logo Header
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

    // Sub-header & Tagline
    ctx.fillStyle = '#00AEEF';
    ctx.font = '700 32px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('— H Y D R A T I O N —', frontX, 335);

    ctx.fillStyle = '#D6D6D6';
    ctx.font = '600 22px Montserrat, sans-serif';
    ctx.fillText('WINNING IS DONE BETWEEN ROUNDS.', frontX, 375);

    // B. Category Horizontal Band: ELECTROLYTE DRINK MIX
    const bandY = 410;
    const bandHeight = 70;

    // Band background
    ctx.fillStyle =
      activeFlavor === 'watermelon'
        ? 'rgba(57, 181, 74, 0.18)'
        : 'rgba(0, 123, 255, 0.18)';
    ctx.fillRect(frontX - 420, bandY, 840, bandHeight);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(frontX - 420, bandY, 840, bandHeight);

    ctx.fillStyle = accentColor;
    ctx.font = '900 34px Montserrat, sans-serif';
    ctx.fillText('ELECTROLYTE DRINK MIX', frontX, bandY + 48);

    // C. 3 Clinical Science Icons Row with Vertical Dividers (PRECISION, OPTIMAL, PERFORMANCE)
    const iconY = 540;
    const colSpacing = 240;

    // Vertical divider lines
    ctx.strokeStyle = '#2F2F2F';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(frontX - 120, iconY - 30);
    ctx.lineTo(frontX - 120, iconY + 70);
    ctx.moveTo(frontX + 120, iconY - 30);
    ctx.lineTo(frontX + 120, iconY + 70);
    ctx.stroke();

    // Col 1: Precision Hydration (Droplet)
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

    // Col 2: Optimal Electrolytes (Molecule/Atom)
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

    // Col 3: Performance Recovery (Shield)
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

    // D. Main Flavor Headline
    const flavorY = 710;
    ctx.fillStyle = accentColor;
    ctx.font = '900 48px Montserrat, sans-serif';
    const flavorTitle =
      activeFlavor === 'watermelon' ? 'WATERMELON & MINT' : 'BLUE RASPBERRY';
    ctx.fillText(flavorTitle, frontX, flavorY);

    ctx.fillStyle = '#8A8A8A';
    ctx.font = '700 22px Montserrat, sans-serif';
    ctx.fillText('NATURALLY FLAVORED', frontX, flavorY + 36);

    // E. Bottom Specs Footer Row (Servings, Net Wt, Informed Sport Seal)
    const footerY = 850;

    // Left: 30 SERVINGS
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 52px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('30', frontX - 320, footerY);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '700 20px Montserrat, sans-serif';
    ctx.fillText('SERVINGS', frontX - 320, footerY + 28);

    // Center: DIETARY SUPPLEMENT / NET WT. 15.2 OZ (432g)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px Montserrat, sans-serif';
    ctx.fillText('DIETARY SUPPLEMENT', frontX, footerY - 10);
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText('NET WT. 15.2 OZ (432g)', frontX, footerY + 18);

    // Right: INFORMED SPORT SEAL BADGE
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

    // Nutrition Facts Grid Container Box
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 3;
    ctx.strokeRect(backX - 300, 220, 600, 520);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px Inter, sans-serif';
    ctx.fillText('Serving Size: 1 Scoop (14.4g)', backX, 270);

    ctx.fillStyle = '#2A2A2A';
    ctx.fillRect(backX - 280, 290, 560, 4);

    // Table rows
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

    // Create Three Texture
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.needsUpdate = true;
    return texture;
  }, [activeFlavor, logoImage]);

  return (
    <group ref={meshRef} position={[0, -0.3, 0]} scale={0.58}>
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

      {/* Ribbed Matte-Black Cap / Lid (Matching canister-example.jpeg tall cap) */}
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

export default function FormulaProductCanvas({
  activeFlavor = 'blue-raspberry',
}: FormulaProductCanvasProps) {
  const isDragging = useRef(false);
  const previousMouseX = useRef(0);
  const manualRotY = useRef(Math.PI * 2.5 - 0.25);

  // Global window pointer listeners for drag rotation
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - previousMouseX.current;
      previousMouseX.current = e.clientX;
      manualRotY.current += deltaX * 0.008;
    };

    const handlePointerUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    previousMouseX.current = e.clientX;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lights matching v2 high-contrast clinical setup 100% */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 7]} intensity={2.5} castShadow />
        <directionalLight position={[-5, 3, -3]} intensity={0.8} color="#00AEEF" />
        <pointLight
          position={[2, 0, 3]}
          intensity={1.5}
          color={activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF'}
        />

        {/* Canister Mesh with continuous auto-rotation and interactive manual drag */}
        <FormulaCanisterMesh
          activeFlavor={activeFlavor}
          manualRotY={manualRotY}
          isDragging={isDragging}
        />
      </Canvas>

      {/* Drag Rotation Badge */}
      <div className="absolute bottom-16 right-12 lg:right-16 px-3 py-1 bg-[#141414]/90 border border-[#2A2A2A] text-[10px] font-mono text-[#00AEEF] uppercase tracking-widest pointer-events-none rounded-none backdrop-blur-sm shadow-md">
        <span>↔ DRAG TO ROTATE TIN (360°)</span>
      </div>
    </div>
  );
}
