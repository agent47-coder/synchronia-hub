
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const NeonButton = ({ 
  children, 
  href, 
  onClick, 
  variant = 'primary', 
  type = 'button',
  disabled = false 
}: NeonButtonProps) => {
  const baseClasses = "inline-flex items-center justify-center px-8 py-3 rounded-2xl font-medium transition-all duration-300 whitespace-nowrap cursor-pointer";
  
  const variants = {
    primary: `${baseClasses} bg-[#50C878] text-white hover:bg-[#50C878]/90 shadow-[0_0_20px_#50C878]/50 hover:shadow-[0_0_30px_#50C878]/70`,
    secondary: `${baseClasses} border-2 border-[#50C878] text-[#50C878] hover:bg-[#50C878] hover:text-white shadow-[0_0_10px_#50C878]/30 hover:shadow-[0_0_20px_#50C878]/50`
  };

  const className = `${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;

  const ButtonContent = () => (
    <motion.span
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      className={className}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </motion.span>
  );

  if (href && !disabled) {
    return (
      <Link href={href}>
        <ButtonContent />
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className="inline-block">
      <ButtonContent />
    </button>
  );
};

export default NeonButton;
