'use client';

import React, { Component, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

class GltfErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LoadedGltf({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export function OptionalGltfLayer({
  glbUrl,
  fallback,
}: {
  glbUrl: string | null | undefined;
  fallback: React.ReactNode;
}) {
  if (!glbUrl) {
    return <>{fallback}</>;
  }

  return (
    <GltfErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGltf url={glbUrl} />
      </Suspense>
    </GltfErrorBoundary>
  );
}
