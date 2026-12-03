'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useHotel } from '@/store/HotelContext';

function clampWithCollision(
  nextPos: THREE.Vector3,
  prevPos: THREE.Vector3,
  sceneView: 'exterior' | 'corridor' | 'room' | 'facility',
  isSuite: boolean
): THREE.Vector3 {
  if (sceneView === 'corridor') {
    nextPos.x = THREE.MathUtils.clamp(nextPos.x, -15.6, 15.6);
    nextPos.z = THREE.MathUtils.clamp(nextPos.z, -1.15, 1.15);
    nextPos.y = 1.62;
    return nextPos;
  }

  if (sceneView === 'room') {
    nextPos.y = 1.62;
    const minX = isSuite ? -6.9 : -2.65;
    nextPos.x = THREE.MathUtils.clamp(nextPos.x, minX, 6.45);
    nextPos.z = THREE.MathUtils.clamp(nextPos.z, -10.75, 1.25);

    // Wall partition between Bedroom (x < 2.8) and Bathroom (x > 2.8)
    // Open pocket doorway ONLY exists along z in [-3.6, -2.1]
    const crossingWall =
      (prevPos.x < 2.8 && nextPos.x >= 2.58 && nextPos.x <= 3.05) ||
      (prevPos.x >= 2.8 && nextPos.x <= 3.05 && nextPos.x >= 2.58);
    if (crossingWall && (nextPos.z > -2.1 || nextPos.z < -3.6)) {
      nextPos.x = prevPos.x;
    }

    // Exterior balcony slider glass wall at z = -8.5 (open right slider ONLY at x in [0.45, 2.55])
    const crossingBalcony =
      (prevPos.z > -8.5 && nextPos.z <= -8.25 && nextPos.z >= -8.75) ||
      (prevPos.z <= -8.5 && nextPos.z >= -8.75 && nextPos.z <= -8.25);
    if (crossingBalcony && (nextPos.x < 0.45 || nextPos.x > 2.55)) {
      nextPos.z = prevPos.z;
    }

    return nextPos;
  }

  return nextPos;
}

export function CameraRig() {
  const { camera, gl } = useThree();
  const {
    sceneView,
    explorationMode,
    cutawayActive,
    selectedFloorNumber,
    activeFloor,
    activeRoom,
    activeCategory,
    activeFacility,
    activePresetId,
    joystickVectorRef,
    reducedMotion,
  } = useHotel();

  const keysRef = useRef<Set<string>>(new Set());
  const draggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const yawRef = useRef(0);
  const pitchRef = useRef(-0.08);
  const lookAtRef = useRef(new THREE.Vector3(0, 13.5, 0));
  const targetPosRef = useRef(new THREE.Vector3(39, 17.5, 54));
  const targetLookRef = useRef(new THREE.Vector3(0, 13.5, 0));
  const prevSceneViewRef = useRef(sceneView);
  const prevRoomIdRef = useRef(activeRoom?.id);
  const prevFacilitySlugRef = useRef(activeFacility?.slug);

  const isSuite =
    activeCategory?.layoutArchetype === 'junior_suite' ||
    activeCategory?.layoutArchetype === 'presidential_suite';

  // Compute desired camera destination whenever scene state changes
  useEffect(() => {
    const viewChanged =
      prevSceneViewRef.current !== sceneView ||
      prevRoomIdRef.current !== activeRoom?.id ||
      prevFacilitySlugRef.current !== activeFacility?.slug;
    prevSceneViewRef.current = sceneView;
    prevRoomIdRef.current = activeRoom?.id;
    prevFacilitySlugRef.current = activeFacility?.slug;

    if (sceneView === 'exterior') {
      const floorY = activeFloor?.elevationY ?? 0;
      if (cutawayActive) {
        targetPosRef.current.set(25, floorY + 12.5, 26);
        targetLookRef.current.set(0, floorY + 1.5, 0);
      } else {
        targetPosRef.current.set(39, 17.5, 54);
        targetLookRef.current.set(0, 13.5, 0);
      }
    } else if (sceneView === 'corridor') {
      targetPosRef.current.set(-12.5, 1.62, 0.25);
      targetLookRef.current.set(4.5, 1.5, -0.35);
    } else if (sceneView === 'room') {
      const presets = activeCategory?.cameraPresets || [];
      const preset = presets.find((p) => p.id === activePresetId) || presets[0];
      if (preset) {
        targetPosRef.current.set(...preset.position);
        targetLookRef.current.set(...preset.target);
      } else {
        targetPosRef.current.set(-1.8, 1.58, -1.9);
        targetLookRef.current.set(0.35, 1.05, -5.2);
      }
    } else if (sceneView === 'facility' && activeFacility) {
      const [px, py, pz] = activeFacility.position3d;
      targetPosRef.current.set(px + 5.8, py + 2.8, pz + 7.4);
      targetLookRef.current.set(...activeFacility.cameraTarget);
    }

    // Sync initial yaw/pitch to look at target cleanly when switching into free walk
    const dir = targetLookRef.current.clone().sub(targetPosRef.current).normalize();
    yawRef.current = Math.atan2(-dir.x, -dir.z);
    pitchRef.current = THREE.MathUtils.clamp(Math.asin(dir.y), -0.85, 0.75);

    // Snap immediately when entering an interior corridor/room/facility so camera never flies through walls/ceilings
    if (reducedMotion || viewChanged) {
      camera.position.copy(targetPosRef.current);
      lookAtRef.current.copy(targetLookRef.current);
      camera.lookAt(lookAtRef.current);
    }
  }, [
    sceneView,
    cutawayActive,
    selectedFloorNumber,
    activeFloor,
    activeRoom?.id,
    activeCategory,
    activeFacility,
    activePresetId,
    reducedMotion,
    camera,
  ]);

  // Keyboard + Drag Look Listeners for Free Explore & Exterior Orbit Inspection
  useEffect(() => {
    const dom = gl.domElement;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      keysRef.current.add(e.code);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      if (explorationMode === 'free' || sceneView === 'room' || sceneView === 'corridor') {
        yawRef.current -= dx * 0.0042;
        pitchRef.current = THREE.MathUtils.clamp(pitchRef.current - dy * 0.0034, -0.75, 0.65);
      } else if (sceneView === 'exterior' || sceneView === 'facility') {
        const offset = targetPosRef.current.clone().sub(targetLookRef.current);
        const radius = offset.length();
        const theta = Math.atan2(offset.x, offset.z) - dx * 0.0055;
        const phi = THREE.MathUtils.clamp(Math.acos(offset.y / radius) - dy * 0.004, 0.35, 1.38);
        offset.x = radius * Math.sin(phi) * Math.sin(theta);
        offset.y = radius * Math.cos(phi);
        offset.z = radius * Math.sin(phi) * Math.cos(theta);
        targetPosRef.current.copy(targetLookRef.current).add(offset);
      }
    };
    const onPointerUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl.domElement, explorationMode, sceneView]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.08);
    if (explorationMode === 'free' && (sceneView === 'room' || sceneView === 'corridor' || sceneView === 'facility')) {
      const forward = new THREE.Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
      const right = new THREE.Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

      let moveF = 0;
      let moveR = 0;
      const k = keysRef.current;
      if (k.has('KeyW') || k.has('ArrowUp')) moveF += 1;
      if (k.has('KeyS') || k.has('ArrowDown')) moveF -= 1;
      if (k.has('KeyD') || k.has('ArrowRight')) moveR += 1;
      if (k.has('KeyA') || k.has('ArrowLeft')) moveR -= 1;

      const joy = joystickVectorRef.current;
      moveF += -joy.y;
      moveR += joy.x;

      if (Math.abs(moveF) > 0.01 || Math.abs(moveR) > 0.01) {
        const speed = 3.2 * dt;
        const deltaVec = new THREE.Vector3()
          .addScaledVector(forward, moveF * speed)
          .addScaledVector(right, moveR * speed);
        const candidate = camera.position.clone().add(deltaVec);
        const clamped = clampWithCollision(candidate, camera.position, sceneView, Boolean(isSuite));
        camera.position.copy(clamped);
        targetPosRef.current.copy(clamped);
      } else {
        camera.position.lerp(targetPosRef.current, Math.min(1, dt * 6));
      }

      const lookDir = new THREE.Vector3(
        -Math.sin(yawRef.current) * Math.cos(pitchRef.current),
        Math.sin(pitchRef.current),
        -Math.cos(yawRef.current) * Math.cos(pitchRef.current)
      );
      const nextLook = camera.position.clone().addScaledVector(lookDir, 6);
      lookAtRef.current.lerp(nextLook, Math.min(1, dt * 10));
      camera.lookAt(lookAtRef.current);
      return;
    }

    // Damped cinematic camera motion for Guided, Floor Explorer, Room Tour
    const factor = reducedMotion ? 1 : Math.min(1, dt * 4.5);
    camera.position.lerp(targetPosRef.current, factor);
    lookAtRef.current.lerp(targetLookRef.current, factor);
    camera.lookAt(lookAtRef.current);
  });

  return null;
}
