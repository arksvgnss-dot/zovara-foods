import React, { useState, useEffect } from 'react';
import { SHOP_CONFIG } from '../../config/shopConfig';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ProductImage: React.FC<ProductImageProps> = ({ src, alt, className, style }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={className}
        style={{
          ...style,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: 16,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #3c142e 0%, #501d3d 55%, #cb5423 100%)',
          color: '#fdf7ec',
        }}
        role="img"
        aria-label={alt}
      >
        <img
          src="/logo-light.png"
          alt="Zovara Foods"
          style={{ width: 92, height: 'auto', opacity: 0.92 }}
        />
        <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25 }}>{alt}</span>
        <span style={{ fontSize: 10.5, opacity: 0.8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {SHOP_CONFIG.brandName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
};
