import React, { useState, useEffect } from 'react';
import { UpOutlined } from '@ant-design/icons';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="mobile-scroll-to-top"
      aria-label="Scroll to top"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '20px',
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #501d3d 0%, #cb5423 100%)',
        color: '#fdf7ec',
        border: '1.5px solid rgba(253, 247, 236, 0.3)',
        boxShadow: '0 8px 24px rgba(80, 29, 61, 0.35), 0 2px 8px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        cursor: 'pointer',
        zIndex: 9999,
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
      }}
    >
      <UpOutlined />
      <style>{`
        @media (min-width: 1025px) {
          .mobile-scroll-to-top {
            display: none !important;
          }
        }
      `}</style>
    </button>
  );
};
