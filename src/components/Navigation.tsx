import React, { useState, useEffect, useRef } from 'react';
import { Button, Badge } from 'antd';
import {
  MenuOutlined,
  CloseOutlined,
  HomeOutlined,
  ReadOutlined,
  MailOutlined,
  InstagramOutlined,
  WhatsAppOutlined,
  PhoneOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import { NavLink, Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG, buildWhatsAppUrl } from '../config/shopConfig';

interface NavigationProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ theme, onThemeChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { totalItems, dispatch: cartDispatch } = useCart();

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 140 && currentY > lastY && currentY - lastY > 8) {
        if (!menuOpen) setHeaderHidden(true);
      } else if (lastY - currentY > 6 || currentY < 120) {
        setHeaderHidden(false);
      }
      lastY = currentY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 72) setHeaderHidden(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (headerHidden) {
      document.documentElement.setAttribute('data-header-hidden', 'true');
    } else {
      document.documentElement.removeAttribute('data-header-hidden');
    }
    return () => {
      document.documentElement.removeAttribute('data-header-hidden');
    };
  }, [headerHidden]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const navLinks = [
    { label: 'Home', path: '/', icon: <HomeOutlined /> },
    { label: 'Shop', path: '/shop', icon: <ShoppingOutlined /> },
    { label: 'Blog', path: '/blog', icon: <ReadOutlined /> },
    { label: 'Contact', path: '/contact', icon: <MailOutlined /> },
  ];

  const topBarBg = theme === 'light' ? '#501d3d' : '#160711';
  const mainHeaderBg = theme === 'light' ? 'rgba(255, 252, 246, 0.96)' : 'rgba(42, 14, 32, 0.94)';
  const mainHeaderShadow =
    theme === 'light'
      ? '0 12px 36px rgba(80, 29, 61, 0.11), 0 2px 8px rgba(80, 29, 61, 0.04)'
      : '0 16px 40px rgba(0, 0, 0, 0.46), 0 0 1px rgba(224, 107, 57, 0.35)';
  const mainHeaderBorder =
    theme === 'light'
      ? '1px solid rgba(80, 29, 61, 0.1)'
      : '1px solid rgba(224, 107, 57, 0.25)';

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SHOP_CONFIG.brandName}! I would like to enquire about your homemade pickles, podis, sweets & snacks.`
  );

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transform: headerHidden ? 'translateY(-115%)' : 'translateY(0)',
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
    >
      {/* Top Announcement Bar */}
      <div
        className="top-announcement-bar"
        style={{
          background: topBarBg,
          color: '#fdf7ec',
          padding: '6px 28px',
          fontSize: '0.82rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(253, 247, 236, 0.08)',
        }}
      >
        <div
          className="announcement-left"
          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#e06b39',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span className="announcement-text">
            Handcrafted homemade pickles, podis, sweets &amp; millet mixes — freshly packed for your home.
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.95rem' }}>
          <a
            href={`tel:+${SHOP_CONFIG.whatsappNumber}`}
            style={{
              color: '#fdf7ec',
              opacity: 0.92,
              textDecoration: 'none',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <PhoneOutlined style={{ color: '#f08956' }} /> {SHOP_CONFIG.whatsappDisplay}
          </a>
          <a
            href={SHOP_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fdf7ec', opacity: 0.9 }}
            aria-label="Instagram"
          >
            <InstagramOutlined />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#fdf7ec', opacity: 0.9 }}
            aria-label="WhatsApp"
          >
            <WhatsAppOutlined style={{ color: '#f08956' }} />
          </a>
          <a
            href={`mailto:${SHOP_CONFIG.email}`}
            style={{ color: '#fdf7ec', opacity: 0.9 }}
            aria-label="Email"
          >
            <MailOutlined />
          </a>
        </div>
      </div>

      {/* Main Floating Capsule Header */}
      <header
        style={{
          margin: '10px auto',
          maxWidth: '1240px',
          width: 'calc(100% - 32px)',
          background: mainHeaderBg,
          boxShadow: mainHeaderShadow,
          borderRadius: '100px',
          padding: '6px 14px 6px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: mainHeaderBorder,
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        }}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: 'inherit',
            padding: '2px 0',
          }}
          aria-label="Zovara Foods Home"
        >
          <img
            src={theme === 'light' ? '/logo.png' : '/logo-light.png'}
            alt="Zovara Foods"
            style={{
              height: '44px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </Link>

        {/* Desktop Nav — Strictly 4 Links + CTA + Cart + Theme */}
        <nav
          className="desktop-only"
          style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'nowrap' }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                whiteSpace: 'nowrap',
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: isActive ? 700 : 600,
                color: isActive
                  ? theme === 'light'
                    ? '#501d3d'
                    : '#fdf7ec'
                  : theme === 'light'
                  ? '#5d3b4f'
                  : 'rgba(253, 247, 236, 0.84)',
                background: isActive
                  ? theme === 'light'
                    ? 'rgba(203, 84, 35, 0.12)'
                    : 'rgba(224, 107, 57, 0.24)'
                  : 'transparent',
                border: isActive
                  ? theme === 'light'
                    ? '1px solid rgba(203, 84, 35, 0.28)'
                    : '1px solid rgba(224, 107, 57, 0.42)'
                  : '1px solid transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              })}
            >
              <span style={{ color: '#cb5423', fontSize: '14px', lineHeight: 0 }}>
                {link.icon}
              </span>
              {link.label}
            </NavLink>
          ))}

          <div
            style={{
              width: '1px',
              height: '24px',
              background:
                theme === 'light' ? 'rgba(80, 29, 61, 0.14)' : 'rgba(253, 247, 236, 0.18)',
              margin: '0 6px',
            }}
          />

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <Button
              type="primary"
              icon={<WhatsAppOutlined style={{ fontSize: '16px' }} />}
              style={{
                height: '42px',
                borderRadius: '100px',
                fontSize: '0.86rem',
                fontWeight: 700,
                padding: '0 20px',
                background:
                  theme === 'light'
                    ? '#501d3d'
                    : 'linear-gradient(135deg, #cb5423 0%, #e06b39 100%)',
                color: '#fdf7ec',
                border: 'none',
                boxShadow: '0 5px 16px rgba(80, 29, 61, 0.22)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              Order Now
            </Button>
          </a>

          {/* Cart Button */}
          <Badge
            count={totalItems}
            size="small"
            color="#cb5423"
            offset={[-2, 4]}
            style={{
              color: '#fdf7ec',
              fontWeight: 700,
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            <Button
              type="text"
              onClick={() => cartDispatch({ type: 'OPEN_CART' })}
              icon={
                <ShoppingOutlined
                  style={{
                    color: theme === 'light' ? '#501d3d' : '#fdf7ec',
                    fontSize: '18px',
                  }}
                />
              }
              aria-label={`Open cart (${totalItems} items)`}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  theme === 'light'
                    ? 'rgba(80, 29, 61, 0.06)'
                    : 'rgba(253, 247, 236, 0.08)',
                border: '1px solid var(--glass-border)',
                marginLeft: '4px',
              }}
            />
          </Badge>

          <div style={{ marginLeft: '2px', flexShrink: 0 }}>
            <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
          </div>
        </nav>

        {/* Mobile Nav */}
        <div
          className="mobile-only"
          ref={menuRef}
          style={{ position: 'relative', display: 'none', alignItems: 'center', gap: '8px' }}
        >
          <Badge count={totalItems} size="small" color="#cb5423" offset={[-2, 4]}>
            <Button
              type="text"
              onClick={() => cartDispatch({ type: 'OPEN_CART' })}
              icon={
                <ShoppingOutlined
                  style={{
                    color: theme === 'light' ? '#501d3d' : '#fdf7ec',
                    fontSize: '18px',
                  }}
                />
              }
              aria-label={`Open cart (${totalItems} items)`}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  theme === 'light'
                    ? 'rgba(80, 29, 61, 0.06)'
                    : 'rgba(253, 247, 236, 0.08)',
                border: '1px solid var(--glass-border)',
              }}
            />
          </Badge>

          <ThemeToggle theme={theme} onThemeChange={onThemeChange} />

          <Button
            type="text"
            onClick={() => setMenuOpen((p) => !p)}
            icon={
              menuOpen ? (
                <CloseOutlined
                  style={{ color: theme === 'light' ? '#501d3d' : '#fdf7ec', fontSize: '18px' }}
                />
              ) : (
                <MenuOutlined
                  style={{ color: theme === 'light' ? '#501d3d' : '#fdf7ec', fontSize: '18px' }}
                />
              )
            }
            style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                theme === 'light'
                  ? 'rgba(80, 29, 61, 0.06)'
                  : 'rgba(253, 247, 236, 0.08)',
              border: '1px solid var(--glass-border)',
              borderRadius: '50%',
            }}
            aria-label="Toggle Menu"
          />

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 14px)',
                right: 0,
                width: '235px',
                background: theme === 'light' ? '#fdfaf4' : '#290d1f',
                border:
                  theme === 'light'
                    ? '1px solid rgba(80, 29, 61, 0.14)'
                    : '1px solid rgba(224, 107, 57, 0.28)',
                borderRadius: '20px',
                boxShadow:
                  theme === 'light'
                    ? '0 16px 40px rgba(80, 29, 61, 0.16)'
                    : '0 20px 48px rgba(0, 0, 0, 0.5)',
                overflow: 'hidden',
                zIndex: 2000,
              }}
            >
              <div style={{ padding: '12px 10px' }}>
                {navLinks.map((link, idx) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    style={({ isActive }) => ({
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      marginBottom: idx < navLinks.length - 1 ? '4px' : 0,
                      fontSize: '0.92rem',
                      fontWeight: isActive ? 700 : 600,
                      color: isActive
                        ? theme === 'light'
                          ? '#501d3d'
                          : '#fdf7ec'
                        : theme === 'light'
                        ? '#5d3b4f'
                        : 'rgba(253, 247, 236, 0.85)',
                      background: isActive
                        ? theme === 'light'
                          ? 'rgba(203, 84, 35, 0.12)'
                          : 'rgba(224, 107, 57, 0.22)'
                        : 'transparent',
                      textDecoration: 'none',
                    })}
                  >
                    <span style={{ color: '#cb5423', fontSize: '15px', lineHeight: 0 }}>
                      {link.icon}
                    </span>
                    {link.label}
                  </NavLink>
                ))}
              </div>

              <div style={{ padding: '12px', borderTop: '1px solid var(--glass-border)' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <button
                    type="button"
                    style={{
                      width: '100%',
                      height: '42px',
                      background:
                        theme === 'light'
                          ? '#501d3d'
                          : 'linear-gradient(135deg, #cb5423 0%, #e06b39 100%)',
                      color: '#fdf7ec',
                      border: 'none',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    <WhatsAppOutlined style={{ fontSize: '17px' }} /> Order on WhatsApp
                  </button>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <style>{`
        @media (min-width: 1025px) {
          .desktop-only { display: flex !important; }
          .mobile-only  { display: none  !important; }
        }
        @media (max-width: 1024px) {
          .desktop-only { display: none  !important; }
          .mobile-only  { display: flex  !important; }
          .announcement-text,
          .announcement-left { display: none !important; }
          .top-announcement-bar {
            padding: 6px 14px !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Navigation;
