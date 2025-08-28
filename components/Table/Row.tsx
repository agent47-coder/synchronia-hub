'use client';

import { motion } from 'framer-motion';

interface RowProps {
  children: React.ReactNode;
  isHeader?: boolean;
  className?: string;
}

const Row: React.FC<RowProps> = ({ children, isHeader = false, className = '' }) => {
  const Component = isHeader ? 'thead' : 'tbody';
  const RowElement = 'tr';

  return (
    <Component>
      <motion.tr
        whileHover={!isHeader ? { backgroundColor: 'rgba(0, 255, 135, 0.05)' } : {}}
        className={`${isHeader 
          ? 'border-b border-[#00ff87]/30 bg-[#00ff87]/10' 
          : 'border-b border-[#00ff87]/10 hover:bg-[#00ff87]/5'
        } transition-colors duration-200 ${className}`}
      >
        {children}
      </motion.tr>
    </Component>
  );
};

export default Row;