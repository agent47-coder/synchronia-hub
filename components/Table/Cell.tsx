'use client';

interface CellProps {
  children: React.ReactNode;
  isHeader?: boolean;
  className?: string;
}

const Cell: React.FC<CellProps> = ({ children, isHeader = false, className = '' }) => {
  const Component = isHeader ? 'th' : 'td';

  return (
    <Component
      className={`px-4 py-3 text-left ${
        isHeader 
          ? 'text-[#00ff87] font-semibold text-sm uppercase tracking-wider' 
          : 'text-white'
      } ${className}`}
    >
      {children}
    </Component>
  );
};

export default Cell;