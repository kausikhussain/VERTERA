'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MarkerEntry {
  id: string;
  node: React.ReactNode;
}

const markersMap = new Map<string, React.ReactNode>();
const domMap = new Map<string, HTMLDivElement>();
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((fn) => fn());
}

export function MarkerOverlayLayer() {
  const [entries, setEntries] = useState<MarkerEntry[]>([]);

  useEffect(() => {
    const sync = () => {
      setEntries(Array.from(markersMap.entries()).map(([id, node]) => ({ id, node })));
    };
    listeners.add(sync);
    sync();
    return () => {
      listeners.delete(sync);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden={entries.length === 0}>
      {entries.map((entry) => (
        <div
          key={entry.id}
          ref={(el) => {
            if (el) domMap.set(entry.id, el);
            else domMap.delete(entry.id);
          }}
          style={{ display: 'none', position: 'absolute', top: 0, left: 0 }}
          className="pointer-events-auto"
        >
          {entry.node}
        </div>
      ))}
    </div>
  );
}

const tempVec = new THREE.Vector3();

export function SafeHtmlPin({
  position = [0, 0, 0],
  children,
}: {
  position?: [number, number, number];
  center?: boolean;
  children: React.ReactNode;
}) {
  const id = useId();
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    markersMap.set(id, children);
    emitChange();
  }, [id, children]);

  useEffect(() => {
    return () => {
      markersMap.delete(id);
      domMap.delete(id);
      emitChange();
    };
  }, [id]);

  useFrame(({ camera, size }) => {
    if (!groupRef.current) return;
    const dom = domMap.get(id);
    if (!dom) return;

    tempVec.setFromMatrixPosition(groupRef.current.matrixWorld);
    tempVec.project(camera);

    const visible =
      tempVec.z <= 1 &&
      tempVec.z >= -1 &&
      tempVec.x >= -1.15 &&
      tempVec.x <= 1.15 &&
      tempVec.y >= -1.15 &&
      tempVec.y <= 1.15;

    if (!visible) {
      dom.style.display = 'none';
      return;
    }

    const x = (tempVec.x * 0.5 + 0.5) * size.width;
    const y = (-tempVec.y * 0.5 + 0.5) * size.height;
    dom.style.display = 'block';
    dom.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  });

  return <group ref={groupRef} position={position} />;
}
