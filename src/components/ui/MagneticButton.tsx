'use client';

import { useRef, useState, ReactNode, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

export function MagneticButton({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.14, y: relY * 0.18 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 text-xs sm:text-[13px] uppercase tracking-editorial font-medium transition-colors duration-300 whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-tech';

  const variantClasses = {
    primary:
      'bg-ivory text-obsidian hover:text-ivory border border-ivory',
    secondary:
      'bg-obsidian/55 backdrop-blur-sm text-ivory border border-ivory/25 hover:border-champagne/60',
    outline:
      'bg-transparent text-ivory border border-ivory/20 hover:border-champagne/60',
  }[variant];

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {/* Preenchimento deslizante sutil no hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out ${
          variant === 'primary' ? 'bg-navy' : 'bg-ivory/[0.08]'
        }`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </motion.a>
  );
}
