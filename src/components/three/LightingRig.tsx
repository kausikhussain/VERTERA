'use client';

import React, { useMemo } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { LightingMode } from '@/types/hotel';

const THEME_CONFIG: Record<
  LightingMode,
  {
    bg: string;
    fog: string;
    fogNear: number;
    fogFar: number;
    sunPos: [number, number, number];
    sunColor: string;
    sunIntensity: number;
    ambientColor: string;
    ambientIntensity: number;
    hemiSky: string;
    hemiGround: string;
    envIntensity: number;
    skyTop: string;
    skyHorizon: string;
  }
> = {
  day: {
    bg: '#b9cfe2',
    fog: '#c9dae8',
    fogNear: 48,
    fogFar: 185,
    sunPos: [34, 42, 26],
    sunColor: '#fff7e8',
    sunIntensity: 2.35,
    ambientColor: '#dce6f2',
    ambientIntensity: 0.72,
    hemiSky: '#d9ecff',
    hemiGround: '#b59d82',
    envIntensity: 0.9,
    skyTop: '#5b8ab8',
    skyHorizon: '#dbe7f0',
  },
  sunset: {
    bg: '#231b26',
    fog: '#3d2a33',
    fogNear: 42,
    fogFar: 175,
    sunPos: [-42, 16, -34],
    sunColor: '#ffaa64',
    sunIntensity: 2.25,
    ambientColor: '#7a5d66',
    ambientIntensity: 0.58,
    hemiSky: '#f09468',
    hemiGround: '#3d2b24',
    envIntensity: 0.78,
    skyTop: '#242b47',
    skyHorizon: '#e88b5a',
  },
  night: {
    bg: '#090d16',
    fog: '#0d1321',
    fogNear: 38,
    fogFar: 165,
    sunPos: [25, 34, -28],
    sunColor: '#98b6ff',
    sunIntensity: 0.65,
    ambientColor: '#25324d',
    ambientIntensity: 0.42,
    hemiSky: '#1c2a46',
    hemiGround: '#1a1512',
    envIntensity: 0.52,
    skyTop: '#060912',
    skyHorizon: '#162038',
  },
};

export function LightingRig({ mode }: { mode: LightingMode }) {
  const cfg = THEME_CONFIG[mode];

  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(cfg.skyTop) },
        bottomColor: { value: new THREE.Color(cfg.skyHorizon) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          float t = clamp(pow(max(h, 0.0), 0.55), 0.0, 1.0);
          gl_FragColor = vec4(mix(bottomColor, topColor, t), 1.0);
        }
      `,
    });
  }, [cfg.skyHorizon, cfg.skyTop]);

  return (
    <>
      <color attach="background" args={[cfg.bg]} />
      <fog attach="fog" args={[cfg.fog, cfg.fogNear, cfg.fogFar]} />

      <mesh material={skyMaterial} scale={180}>
        <sphereGeometry args={[1, 32, 20]} />
      </mesh>

      <ambientLight color={cfg.ambientColor} intensity={cfg.ambientIntensity} />
      <hemisphereLight args={[cfg.hemiSky, cfg.hemiGround, 0.72]} />

      <directionalLight
        castShadow
        position={cfg.sunPos}
        intensity={cfg.sunIntensity}
        color={cfg.sunColor}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={5}
        shadow-camera-far={130}
        shadow-camera-left={-36}
        shadow-camera-right={36}
        shadow-camera-top={42}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0005}
      />

      <directionalLight
        position={[-cfg.sunPos[0] * 0.7, 16, Math.abs(cfg.sunPos[2]) + 16]}
        intensity={mode === 'night' ? 0.42 : mode === 'sunset' ? 0.95 : 0.6}
        color={mode === 'sunset' ? '#ffd7b0' : '#e6eefc'}
      />

      {/* Procedural Studio IBL Environment — Zero external CDN HDR dependencies */}
      <Environment resolution={128} frames={1} environmentIntensity={cfg.envIntensity}>
        <Lightformer
          form="rect"
          intensity={mode === 'day' ? 2.4 : mode === 'sunset' ? 2.1 : 0.9}
          color={mode === 'sunset' ? '#ffb578' : mode === 'night' ? '#5675b8' : '#ffffff'}
          position={[0, 12, -16]}
          scale={[32, 12, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={mode === 'day' ? 1.5 : 1.1}
          color={mode === 'sunset' ? '#ffd9a8' : '#e8dfd4'}
          position={[18, 6, 12]}
          scale={[16, 10, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color={mode === 'night' ? '#ffb86b' : '#fff5e4'}
          position={[-14, 10, 8]}
          scale={8}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
