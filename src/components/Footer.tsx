import React from 'react';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  InstagramOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { SHOP_CONFIG, buildWhatsAppUrl } from '../config/shopConfig';

const socialIcons = [
  { icon: <MailOutlined />, href: `mailto:${SHOP_CONFIG.email}`, label: 'Email' },
  { icon: <PhoneOutlined />, href: `tel:+${SHOP_CONFIG.whatsappNumber}`, label: 'Phone' },
  {
    icon: <WhatsAppOutlined />,
    href: buildWhatsAppUrl(`Hello ${SHOP_CONFIG.brandName}!`),
    label: 'WhatsApp',
  },
  { icon: <InstagramOutlined />, href: SHOP_CONFIG.instagramUrl, label: 'Instagram' },
];

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const categoryLinks = [
  { label: 'Veg Pickles', href: '/shop?category=Veg+Pickles' },
  { label: 'Non-Veg Pickles', href: '/shop?category=Non-Veg+Pickles' },
  { label: 'Powders & Podis', href: '/shop?category=Powders+%26+Podis' },
  { label: 'Traditional Sweets', href: '/shop?category=Sweets' },
  { label: 'Savory Snacks', href: '/shop?category=Savory+Snacks' },
  { label: 'Healthy Premixes', href: '/shop?category=Healthy+Premixes' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #3c142e 0%, #260b1d 100%)',
        borderTop: '2px solid rgba(203, 84, 35, 0.45)',
        paddingTop: '52px',
        paddingBottom: '0',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-col footer-brand-col">
            <div style={{ marginBottom: '14px' }}>
              <img
                src="/logo-light.png"
                alt="Zovara Foods"
                style={{ height: '62px', width: 'auto', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <p
              style={{
                color: '#e5d3db',
                fontSize: '0.9rem',
                lineHeight: 1.65,
                marginBottom: '14px',
                maxWidth: '300px',
              }}
            >
              Authentic homemade pickles, aromatic podis, traditional sweets, crispy snacks, pure spices &amp; sprouted millet mixes crafted in small batches.
            </p>
            <div
              className="footer-tagline-pill"
              style={{
                display: 'inline-block',
                background: 'rgba(203, 84, 35, 0.16)',
                border: '1px dashed rgba(240, 137, 86, 0.45)',
                borderRadius: '9999px',
                padding: '6px 14px',
                color: '#ffcfb0',
                fontWeight: 600,
                fontSize: '0.78rem',
                marginBottom: '18px',
              }}
            >
              Small-Batch • Zero Shortcuts • Pure Taste
            </div>
            <div className="social-icons-wrapper" style={{ display: 'flex', gap: '10px' }}>
              {socialIcons.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'rgba(253, 247, 236, 0.08)',
                    border: '1px solid rgba(253, 247, 236, 0.15)',
                    color: '#f08956',
                    textDecoration: 'none',
                    fontSize: '16px',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col footer-nav-col">
            <h4 style={{ color: '#fdf7ec', fontSize: '0.98rem', fontWeight: 700, marginBottom: '16px' }}>
              Explore
            </h4>
            <div className="footer-nav-links" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="footer-nav-link"
                  style={{
                    color: '#decad3',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f08956')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#decad3')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Shop Categories */}
          <div className="footer-col footer-nav-col">
            <h4 style={{ color: '#fdf7ec', fontSize: '0.98rem', fontWeight: 700, marginBottom: '16px' }}>
              Categories
            </h4>
            <div className="footer-nav-links" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {categoryLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="footer-nav-link"
                  style={{
                    color: '#decad3',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f08956')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#decad3')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col footer-office-col">
            <h4 style={{ color: '#fdf7ec', fontSize: '0.98rem', fontWeight: 700, marginBottom: '16px' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#decad3', fontSize: '0.87rem' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <EnvironmentOutlined style={{ color: '#f08956', fontSize: '15px', marginTop: '3px', flexShrink: 0 }} />
                <span style={{ lineHeight: 1.55 }}>{SHOP_CONFIG.deliveryArea}</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <PhoneOutlined style={{ color: '#f08956', fontSize: '15px', flexShrink: 0 }} />
                <a href={`tel:+${SHOP_CONFIG.whatsappNumber}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  {SHOP_CONFIG.whatsappDisplay}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <MailOutlined style={{ color: '#f08956', fontSize: '15px', flexShrink: 0 }} />
                <a href={`mailto:${SHOP_CONFIG.email}`} style={{ color: 'inherit', textDecoration: 'none', wordBreak: 'break-word' }}>
                  {SHOP_CONFIG.email}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <InstagramOutlined style={{ color: '#f08956', fontSize: '15px', flexShrink: 0 }} />
                <a href={SHOP_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  @{SHOP_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(253, 247, 236, 0.1)',
            marginTop: '32px',
            padding: '20px 0 24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            textAlign: 'center',
          }}
        >
          <p style={{ color: '#c4abb6', fontSize: '0.82rem', margin: 0 }}>
            © {currentYear} {SHOP_CONFIG.brandName}. All rights reserved.
          </p>
          <span style={{ color: '#7d5b6a', fontSize: '0.82rem' }}>·</span>
          <p style={{ color: '#c4abb6', fontSize: '0.82rem', margin: 0 }}>
            Authentic Homemade Indian Flavors, Freshly Packed.
          </p>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.75fr 0.95fr 1fr;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .footer-brand-col {
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
