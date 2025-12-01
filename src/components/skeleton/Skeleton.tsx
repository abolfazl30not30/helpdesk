'use client';

import { ReactNode } from 'react';

interface SkeletonProps {
  className?: string;
  children?: ReactNode;
}

// Base skeleton element with shimmer effect
export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div 
      className={`skeleton-shimmer rounded-lg ${className}`}
      aria-hidden="true"
    />
  );
}

// Circle skeleton (for avatars)
export function SkeletonCircle({ className = '' }: SkeletonProps) {
  return (
    <div 
      className={`skeleton-shimmer rounded-full ${className}`}
      aria-hidden="true"
    />
  );
}

// Squircle skeleton (for agent cards)
export function SkeletonSquircle({ className = '' }: SkeletonProps) {
  return (
    <div 
      className={`skeleton-shimmer rounded-[42%] ${className}`}
      aria-hidden="true"
    />
  );
}

// Text line skeleton
export function SkeletonText({ className = '', lines = 1 }: SkeletonProps & { lines?: number }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div 
          key={i}
          className="skeleton-shimmer h-4 rounded-md"
          style={{ 
            width: i === lines - 1 && lines > 1 ? '70%' : '100%',
            animationDelay: `${i * 0.1}s`
          }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

// Wrapper with crossfade transition
interface SkeletonWrapperProps {
  isLoading: boolean;
  skeleton: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SkeletonWrapper({ isLoading, skeleton, children, className = '' }: SkeletonWrapperProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Skeleton layer */}
      <div 
        className={`
          transition-opacity duration-500 ease-out
          ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
        style={{ position: isLoading ? 'relative' : 'absolute', inset: 0 }}
      >
        {skeleton}
      </div>
      
      {/* Content layer */}
      <div 
        className={`
          transition-opacity duration-500 ease-out delay-100
          ${isLoading ? 'opacity-0 absolute inset-0 pointer-events-none' : 'opacity-100'}
        `}
      >
        {children}
      </div>
    </div>
  );
}

