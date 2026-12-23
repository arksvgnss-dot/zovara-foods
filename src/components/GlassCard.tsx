import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  hoverable = true,
  className = '',
  style,
  ...props
}) => {
  return (
    <div
      className={`${hoverable ? 'glass-card' : 'glass-panel'} ${className}`}
      style={{
        padding: '24px',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
export default GlassCard;
