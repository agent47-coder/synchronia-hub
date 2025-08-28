'use client';

import { motion } from 'framer-motion';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`overflow-x-auto rounded-2xl bg-black/30 border border-[#00ff87]/20 ${className}`}
    >
      <table className="w-full">
        {children}
      </table>
    </motion.div>
  );
};

export default Table;