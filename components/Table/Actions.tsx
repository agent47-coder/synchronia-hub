'use client';

import { motion } from 'framer-motion';

interface ActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  onView?: () => void;
  className?: string;
}

const Actions: React.FC<ActionsProps> = ({ 
  onEdit, 
  onDelete, 
  onView,
  className = '' 
}) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {onView && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onView}
          className="p-2 rounded-xl bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors duration-200"
          title="Voir"
        >
          <i className="ri-eye-line text-sm"></i>
        </motion.button>
      )}
      
      {onEdit && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEdit}
          className="p-2 rounded-xl bg-[#00ff87]/20 text-[#00ff87] hover:bg-[#00ff87]/30 transition-colors duration-200"
          title="Modifier"
        >
          <i className="ri-edit-line text-sm"></i>
        </motion.button>
      )}
      
      {onDelete && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onDelete}
          className="p-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors duration-200"
          title="Supprimer"
        >
          <i className="ri-delete-bin-line text-sm"></i>
        </motion.button>
      )}
    </div>
  );
};

export default Actions;