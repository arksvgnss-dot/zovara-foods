import React from 'react';
import { Row, Col, Button } from 'antd';
import {
  ArrowRightOutlined,
  ShoppingOutlined,
  SafetyCertificateOutlined,
  CheckCircleOutlined,
  HeartOutlined,
  TruckOutlined,
  WhatsAppOutlined,
  StarFilled,
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { SEOHead, SITE_URL, DEFAULT_OG_IMAGE } from '../components/SEOHead';
import { GlassCard } from '../components/GlassCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProductCard } from '../components/shop/ProductCard';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { SHOP_CONFIG, buildWhatsAppUrl } from '../config/shopConfig';

const CATEGORY_META: Record<string, { tagline: string; image: string }> = {
  'Veg Pickles': {
    tagline: 'Tangy, fiery, sun-cured classics',
    image: '/products/gongura-pickle.jpg',
  },
  'Non-Veg Pickles': {
    tagline: 'Rich, slow-cooked spicy delights',
    image: '/products/gongura-chicken-pickle.jpg',
  },
  'Powders & Podis': {
    tagline: 'Stone-ground aromatic rice mixes',
    image: '/products/special-karivepaku-podi-curry-leaves.jpg',
  },
  Sweets: {
    tagline: 'Pure ghee festive & classic treats',
    image: '/products/ghee-ariselu.jpg',
  },
  'Savory Snacks': {
    tagline: 'Golden, crunchy tea-time bites',
    image: '/products/kajju-pakodi.jpg',
  },
  'Healthy Snacks': {
    tagline: 'Nuts, jaggery & millet goodness',
    image: '/products/bellam-sunnunda.jpg',
  },
  'Healthy Premixes': {
    tagline: 'Quick, wholesome daily nutrition',
    image: '/products/abc-dryfruit-malt-powder.jpg',
  },
  'Spices & Masalas': {
    tagline: 'Pure, vibrant kitchen essentials',
    image: '/products/garam-masala.jpg',
  },
};

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const bestsellers = PRODUCTS.filter((p) => p.popular).slice(0, 8);

  const categoryCounts = PRODUCT_CATEGORIES.reduce<Record<string, number>>((acc, c) => {
    acc[c] = PRODUCTS.filter((p) => p.category === c).length;
    return acc;
  }, {});

  return (
    <div className="fade-in" style={{ position: 'relative', overflow: 'hidden' }}>
      <SEOHead
        title="Zovara Foods | Authentic Homemade Pickles, Podis, Sweets & Healthy Mixes"
        description="Discover Zovara Foods — handcrafted veg & non-veg pickles, karam podis, traditional ghee sweets, crunchy snacks, pure spices, and sprouted millet health mixes."
        keywords="Zovara Foods, homemade pickles, Indian sweets, karam podi, healthy millet mix, non-veg pickles, savory snacks, pure spices"
        canonical="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Store',
          name: SHOP_CONFIG.brandName,
          description: 'Authentic homemade Indian pickles, podis, sweets, snacks, spices & healthy mixes.',
          url: SITE_URL,
          image: DEFAULT_OG_IMAGE,
          telephone: `+${SHOP_CONFIG.whatsappNumber}`,
          email: SHOP_CONFIG.email,
        }}
      />

      {/* 1. HERO SECTION */}
      <section
        style={{
          padding: 'clamp(138px, 15vw, 162px) 24px clamp(52px, 6vw, 76px) 24px',
          maxWidth: '1240px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} lg={12}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  width: 'fit-content',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  background: 'var(--shop-chip-gold-bg)',
                  border: '1px solid var(--shop-chip-gold-border)',
                  color: 'var(--shop-chip-gold-text)',
                  fontWeight: 700,
                  fontSize: '0.76rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                <StarFilled style={{ fontSize: 11 }} /> Handcrafted in Small Batches
              </span>

              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.5rem, 6vw, 4.3rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.8px',
                  margin: 0,
                }}
              >
                Authentic Taste,{' '}
                <span style={{ color: 'var(--accent-color)', fontStyle: 'italic' }}>
                  Crafted Home
                </span>{' '}
                Style.
              </h1>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 'clamp(0.98rem, 2vw, 1.1rem)',
                  lineHeight: 1.75,
                  maxWidth: '530px',
                  margin: 0,
                }}
              >
                From fiery Andhra-style pickles and stone-ground karam podis to pure ghee sweets, crispy tea-time snacks, and nourishing millet premixes — Zovara Foods brings timeless kitchen heritage straight to your table.
              </p>

              <div className="hero-btns" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center', marginTop: '6px' }}>
                <Button
                  type="primary"
                  size="large"
                  className="glass-btn glass-btn-primary flex-center hero-btn-primary"
                  onClick={() => navigate('/shop')}
                  icon={<ShoppingOutlined />}
                  style={{ height: '52px', padding: '0 30px', borderRadius: '9999px', fontSize: '0.98rem' }}
                >
                  Shop All Products ({PRODUCTS.length})
                </Button>

                <Button
                  type="text"
                  size="large"
                  className="glass-btn flex-center hero-btn-secondary"
                  onClick={() => navigate('/shop?category=Veg+Pickles')}
                  icon={<ArrowRightOutlined style={{ color: 'var(--accent-color)' }} />}
                  style={{
                    height: '52px',
                    padding: '0 26px',
                    borderRadius: '9999px',
                    fontSize: '0.96rem',
                    color: 'var(--text-primary)',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--shop-pill-border)',
                  }}
                >
                  Explore Pickles
                </Button>
              </div>

              {/* Mini Stats */}
              <div
                style={{
                  display: 'flex',
                  gap: '28px',
                  flexWrap: 'wrap',
                  marginTop: '14px',
                  paddingTop: '20px',
                  borderTop: '1px solid var(--shop-divider)',
                }}
              >
                {[
                  { num: `${PRODUCTS.length}+`, label: 'Homemade Products' },
                  { num: '8', label: 'Signature Categories' },
                  { num: '100%', label: 'Small-Batch Crafted' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.7rem',
                        fontWeight: 800,
                        color: 'var(--primary-color)',
                        lineHeight: 1.1,
                      }}
                    >
                      {stat.num}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>

          {/* Hero Visual Collage */}
          <Col xs={24} lg={12}>
            <div style={{ position: 'relative', maxWidth: '540px', margin: '0 auto' }}>
              <div className="hero-collage-grid">
                <div className="hero-collage-card hero-collage-tall">
                  <img src="/products/gongura-chicken-pickle.jpg" alt="Zovara Foods Homemade Pickles" />
                  <span className="hero-collage-label">Signature Pickles</span>
                </div>
                <div className="hero-collage-card">
                  <img src="/products/ghee-ariselu.jpg" alt="Traditional Ghee Sweets" />
                  <span className="hero-collage-label">Pure Ghee Sweets</span>
                </div>
                <div className="hero-collage-card">
                  <img src="/products/special-karivepaku-podi-curry-leaves.jpg" alt="Aromatic Spice Podis" />
                  <span className="hero-collage-label">Aromatic Podis</span>
                </div>
              </div>

              {/* Floating Logo Seal */}
              <div
                className="glass-panel"
                style={{
                  position: 'absolute',
                  bottom: '-18px',
                  left: '16px',
                  padding: '12px 18px',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'var(--shop-surface-strong)',
                  border: '1.5px solid rgba(203, 84, 35, 0.35)',
                  boxShadow: '0 14px 36px rgba(80, 29, 61, 0.18)',
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #501d3d 0%, #cb5423 100%)',
                    color: '#fdf7ec',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  <SafetyCertificateOutlined />
                </div>
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Freshly Packed Daily
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-tertiary)' }}>
                    No Artificial Preservatives
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </section>

      {/* 2. TRUST BADGES STRIP */}
      <section
        style={{
          padding: '34px 24px',
          background: 'var(--glass-bg)',
          borderTop: '1px solid var(--shop-divider)',
          borderBottom: '1px solid var(--shop-divider)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <Row gutter={[24, 24]}>
            {[
              {
                title: 'Small-Batch Kitchen',
                desc: 'Cooked fresh with homestyle patience & love.',
                icon: <HeartOutlined style={{ color: '#cb5423', fontSize: 22 }} />,
              },
              {
                title: 'Pure Ingredients',
                desc: 'Handpicked spices, cold-pressed oils & pure ghee.',
                icon: <CheckCircleOutlined style={{ color: '#cb5423', fontSize: 22 }} />,
              },
              {
                title: 'Hygienic Packaging',
                desc: 'Sealed cleanly to lock in aroma and crunch.',
                icon: <SafetyCertificateOutlined style={{ color: '#cb5423', fontSize: 22 }} />,
              },
              {
                title: 'Easy WhatsApp Order',
                desc: 'Simple cart checkout with doorstep delivery.',
                icon: <TruckOutlined style={{ color: '#cb5423', fontSize: 22 }} />,
              },
            ].map((b) => (
              <Col xs={24} sm={12} lg={6} key={b.title}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: 'rgba(203, 84, 35, 0.12)',
                      border: '1px solid rgba(203, 84, 35, 0.22)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {b.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: 3,
                      }}
                    >
                      {b.title}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                      {b.desc}
                    </p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY */}
      <section style={{ padding: '78px 24px 40px', maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <ScrollReveal y={20}>
          <div style={{ textAlign: 'center', marginBottom: '42px' }}>
            <span
              style={{
                color: 'var(--accent-color)',
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Curated Pantry
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: '8px 0 10px',
              }}
            >
              Explore by Category
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 580, margin: '0 auto', fontSize: '0.96rem' }}>
              Authentic recipes passed down through generations — pick your favourites from 8 signature collections.
            </p>
          </div>
        </ScrollReveal>

        <Row gutter={[20, 20]}>
          {PRODUCT_CATEGORIES.map((cat, idx) => {
            const meta = CATEGORY_META[cat];
            return (
              <Col xs={12} sm={12} md={8} lg={6} key={cat}>
                <ScrollReveal delay={(idx % 4) * 0.05} y={18}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    <GlassCard
                      hoverable
                      style={{
                        padding: 0,
                        overflow: 'hidden',
                        borderRadius: '20px',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative', background: 'var(--shop-img-bg)' }}>
                        <img
                          src={meta.image}
                          alt={cat}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            background: 'rgba(80, 29, 61, 0.88)',
                            color: '#fdf7ec',
                            padding: '3px 10px',
                            borderRadius: 9999,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                          }}
                        >
                          {categoryCounts[cat]} items
                        </span>
                      </div>
                      <div style={{ padding: '14px 16px' }}>
                        <h3
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.98rem',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            margin: '0 0 3px',
                          }}
                        >
                          {cat}
                        </h3>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', margin: 0 }}>
                          {meta.tagline}
                        </p>
                      </div>
                    </GlassCard>
                  </Link>
                </ScrollReveal>
              </Col>
            );
          })}
        </Row>
      </section>

      {/* 4. BESTSELLERS */}
      <section style={{ padding: '56px 24px 72px', maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div>
            <span
              style={{
                color: 'var(--accent-color)',
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Customer Favourites
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: '6px 0 0',
              }}
            >
              Signature Bestsellers
            </h2>
          </div>
          <Link to="/shop" className="shop-btn-secondary" style={{ height: 42 }}>
            View All {PRODUCTS.length} Products <ArrowRightOutlined />
          </Link>
        </div>

        <div className="shop-grid">
          {bestsellers.map((product, idx) => (
            <ScrollReveal key={product.id} delay={(idx % 4) * 0.05} y={18} style={{ height: '100%' }}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. BRAND STORY BANNER */}
      <section style={{ padding: '20px 24px 86px', maxWidth: '1240px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <ScrollReveal y={24}>
          <div
            style={{
              background: 'linear-gradient(135deg, #3c142e 0%, #501d3d 55%, #a84019 100%)',
              borderRadius: '28px',
              padding: 'clamp(36px, 5vw, 60px)',
              color: '#fdf7ec',
              boxShadow: '0 22px 54px rgba(80, 29, 61, 0.25)',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(253, 247, 236, 0.14)',
            }}
          >
            <Row gutter={[40, 32]} align="middle">
              <Col xs={24} lg={14}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '5px 14px',
                    borderRadius: 9999,
                    background: 'rgba(253, 247, 236, 0.14)',
                    border: '1px solid rgba(253, 247, 236, 0.24)',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#ffdfc8',
                    marginBottom: 16,
                  }}
                >
                  The Zovara Promise
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.85rem, 3.8vw, 2.7rem)',
                    fontWeight: 700,
                    color: '#fdf7ec',
                    lineHeight: 1.2,
                    marginBottom: 16,
                  }}
                >
                  Tradition on Every Plate, Purity in Every Jar.
                </h2>
                <p
                  style={{
                    color: 'rgba(253, 247, 236, 0.88)',
                    fontSize: '1rem',
                    lineHeight: 1.75,
                    maxWidth: 560,
                    marginBottom: 26,
                  }}
                >
                  At Zovara Foods, every pickle, spice blend, sweet, and millet mix is prepared thoughtfully in hygienic small batches — preserving rich regional flavours, wholesome nutrition, and honest homemade warmth without artificial colours or shortcuts.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link to="/blog" className="shop-btn-primary" style={{ height: 46, padding: '0 24px' }}>
                    Read Our Food Journal <ArrowRightOutlined />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${SHOP_CONFIG.brandName}! I would like to place a bulk / family order.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      height: 46,
                      padding: '0 24px',
                      borderRadius: 9999,
                      border: '1px solid rgba(253, 247, 236, 0.45)',
                      background: 'rgba(253, 247, 236, 0.1)',
                      color: '#fdf7ec',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                    }}
                  >
                    <WhatsAppOutlined /> Bulk &amp; Gift Orders
                  </a>
                </div>
              </Col>
              <Col xs={24} lg={10}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '28px 34px',
                      borderRadius: '24px',
                      background: 'rgba(253, 247, 236, 0.96)',
                      boxShadow: '0 16px 40px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    <img
                      src="/logo.png"
                      alt="Zovara Foods Official Logo"
                      style={{ width: '100%', maxWidth: '280px', height: 'auto', display: 'block' }}
                    />
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        .hero-collage-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          grid-template-rows: repeat(2, 195px);
          gap: 14px;
        }
        .hero-collage-card {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          border: 3px solid rgba(255, 252, 246, 0.9);
          box-shadow: 0 14px 36px rgba(80, 29, 61, 0.16);
          background: var(--shop-img-bg);
        }
        .hero-collage-tall {
          grid-row: 1 / 3;
        }
        .hero-collage-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .hero-collage-card:hover img {
          transform: scale(1.06);
        }
        .hero-collage-label {
          position: absolute;
          bottom: 12px;
          left: 12px;
          padding: 4px 12px;
          border-radius: 9999px;
          background: rgba(80, 29, 61, 0.86);
          color: #fdf7ec;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          backdrop-filter: blur(8px);
        }
        @media (max-width: 560px) {
          .hero-collage-grid {
            grid-template-rows: repeat(2, 150px);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
