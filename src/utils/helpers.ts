import type { MouseEvent } from 'react';
import { scrollToPosition } from './smoothScroll';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function scrollToId(id: string) {
  const el = document.getElementById(id.replace('#', ''));
  if (!el) return;
  const top = el.offsetTop - 72; // 72px = fixed header height
  scrollToPosition(Math.max(0, top));
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function createRipple(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const circle = document.createElement('span');

  circle.style.position = 'absolute';
  circle.style.borderRadius = '9999px';
  circle.style.pointerEvents = 'none';
  circle.style.width = circle.style.height = `${size}px`;
  circle.style.left = `${event.clientX - rect.left - size / 2}px`;
  circle.style.top = `${event.clientY - rect.top - size / 2}px`;
  circle.style.background = 'rgba(255,255,255,0.35)';
  circle.style.transform = 'scale(0)';
  circle.style.opacity = '1';
  circle.style.transition = 'transform 600ms ease-out, opacity 600ms ease-out';
  circle.className = 'ripple-circle';

  target.appendChild(circle);

  requestAnimationFrame(() => {
    circle.style.transform = 'scale(1.6)';
    circle.style.opacity = '0';
  });

  setTimeout(() => circle.remove(), 650);
}