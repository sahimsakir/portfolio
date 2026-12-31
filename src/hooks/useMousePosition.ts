import { useEffect } from 'react';
import { useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

interface Position {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/** Pointer position from -1 to 1 on each axis. Motion values update the DOM without re-rendering React. */
export function useMousePosition(): Position {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const handleMove = (e: MouseEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [x, y, reduceMotion]);

  return { x, y };
}

/** Offsets for a background layer that drifts with the pointer by up to `distance` pixels. */
export function useParallax({ x, y }: Position, distance: number): Position {
  return {
    x: useTransform(x, (v) => v * distance),
    y: useTransform(y, (v) => v * distance),
  };
}
