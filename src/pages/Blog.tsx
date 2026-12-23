import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Tag } from 'antd';
import {
  ReadOutlined,
  FireOutlined,
  HeartOutlined,
  SafetyCertificateOutlined,
  CheckCircleFilled,
  ArrowRightOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import { GlassCard } from '../components/GlassCard';
import { SEOHead } from '../components/SEOHead';
import { ScrollReveal } from '../components/ScrollReveal';

type ArticleFilter = 'all' | 'tradition' | 'nutrition' | 'pairings';

interface Article {
  id: string;
  tag: string;
  filter: Exclude<ArticleFilter, 'all'>;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  highlights: string[];
  shopCategory: string;
}

const ARTICLES: Article[] = [
  {
    id: 'art-of-slow-pickling',
    tag: 'Tradition',
    filter: 'tradition',
    title: 'The Art of Authentic Small-Batch Pickling',
    excerpt:
      'True homemade pickles rely on patience, sun-dried chillies, hand-measured fenugreek and mustard, and aromatic tempering — never artificial preservatives or mass-factory shortcuts.',
    readTime: '4 min read',
    image: '/products/gongura-pickle.jpg',
    highlights: [
      'Hand-selected seasonal ingredients & pure oil',
      'Balanced spice blends roasted right before mixing',
      'Natural shelf life through traditional curing',
    ],
    shopCategory: 'Veg Pickles',
  },
  {
    id: 'millet-morning-premixes',
    tag: 'Nutrition',
    filter: 'nutrition',
    title: 'Why Sprouted Millet Premixes Elevate Busy Mornings',
    excerpt:
      'Sprouting ragi, jonna, and multi-millets unlocks easier digestion and richer mineral absorption — giving families warm, wholesome dosas, idlis, and malt drinks in minutes.',
    readTime: '3 min read',
    image: '/products/sprouted-ragi-java-mix.jpg',
    highlights: [
      'Naturally gluten-free grains rich in fibre & calcium',
      'Paired with moringa, beetroot & dry fruits',
      'Ready to whisk and cook with zero artificial fillers',
    ],
    shopCategory: 'Healthy Premixes',
  },
  {
    id: 'podi-rice-pairings',
    tag: 'Pairings',
    filter: 'pairings',
    title: '5 Classic Ways to Enjoy Stone-Ground Karam Podis',
    excerpt:
      'A spoonful of aromatic karivepaku, velluli, or nalla karam podi transforms ordinary steamed rice, soft idlis, and crisp dosas into comforting, nostalgic meals.',
    readTime: '3 min read',
    image: '/products/velluli-karam-podi.jpg',
    highlights: [
      'Steamed hot rice + pure melted ghee + podi',
      'Crisp golden ghee roast dosa dusted with idly karam',
      'Tossed over roasted veggies, eggs, or stir-fries',
    ],
    shopCategory: 'Powders & Podis',
  },
  {
    id: 'ghee-sweets-heritage',
    tag: 'Tradition',
    filter: 'tradition',
    title: 'Jaggery, Pure Ghee & Timeless Festive Sweets',
    excerpt:
      'From crisp-edged Ghee Ariselu to melt-in-the-mouth Bellam Sunnunda, traditional recipes pair natural jaggery and slow-roasted lentils for soulful sweetness worth sharing.',
    readTime: '4 min read',
    image: '/products/bellam-sunnunda.jpg',
    highlights: [
      'Sweetened traditionally with natural jaggery',
      'Hand-rolled in small fresh batches',
      'Ideal for family evenings, festivals & gifting',
    ],
    shopCategory: 'Sweets',
  },
  {
    id: 'guilt-free-snacking',
    tag: 'Nutrition',
    filter: 'nutrition',
    title: 'Smarter Snacking: Makhana, Sesame & Dry Fruit Laddus',
    excerpt:
      'Swap ultra-processed snacks with crunchy roasted makhana, sesame chikkis, flaxseed laddus, and ragi-jaggery bites designed to keep afternoon energy steady.',
    readTime: '3 min read',
    image: '/products/roasted-makhana-dry-fruits-mix.jpg',
    highlights: [
      'Protein & mineral-dense nuts and seeds',
      'Perfect for tiffin boxes, office desks & travel',
      'Zero refined sugar in our natural jaggery range',
    ],
    shopCategory: 'Healthy Snacks',
  },
  {
    id: 'non-veg-pickle-craft',
    tag: 'Pairings',
    filter: 'pairings',
    title: 'Rich Coastal & Spice-Roasted Non-Veg Pickles',
    excerpt:
      'Slow-simmered Gongura Chicken, Boneless Mutton, and fiery Prawns pickles bring festive depth to everyday lunches, weekend biryanis, and travel meals.',
    readTime: '4 min read',
    image: '/products/gongura-chicken-pickle.jpg',
    highlights: [
      'Slow-cooked tender pieces infused with spice oil',
      'Fresh ginger-garlic paste & aromatic whole masalas',
      'Best stored dry & scooped with a clean spoon',
    ],
    shopCategory: 'Non-Veg Pickles',
  },
];

export const Blog: React.FC = () => {
  const [filter, setFilter] = useState<ArticleFilter>('all');

  const visible =
    filter === 'all' ? ARTICLES : ARTICLES.filter((a) => a.filter === filter);

  return (
    <div className="page-container fade-in">
      <SEOHead
        title="Blog – Food Stories, Traditions & Nutrition"
        description="Read Zovara Foods' journal on traditional Indian pickling, stone-ground karam podis, sprouted millet premixes, pure ghee sweets, and smart everyday snacking."
        keywords="Zovara Foods blog, homemade pickles guide, karam podi uses, sprouted millet nutrition, traditional Indian sweets"
        canonical="/blog"
      />

      <div style={{ textAlign: 'center', marginBottom: 14 }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 15px',
            borderRadius: 9999,
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            background: 'var(--shop-chip-gold-bg)',
            color: 'var(--shop-chip-gold-text)',
            border: '1px solid var(--shop-chip-gold-border)',
          }}
        >
          <ReadOutlined /> Zovara Food Journal
        </span>
      </div>

      <h1 className="page-title">Stories &amp; Food Wisdom</h1>
      <p className="page-subtitle" style={{ marginBottom: 32 }}>
        Discover the craft behind authentic homemade pickles, aromatic podis, wholesome millet mixes, and timeless Indian snacks.
      </p>

      {/* Filter Pills */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 44,
        }}
      >
        {[
          { key: 'all' as ArticleFilter, label: 'All Stories', icon: <ReadOutlined /> },
          { key: 'tradition' as ArticleFilter, label: 'Tradition', icon: <FireOutlined /> },
          { key: 'nutrition' as ArticleFilter, label: 'Nutrition', icon: <HeartOutlined /> },
          { key: 'pairings' as ArticleFilter, label: 'Pairings', icon: <SafetyCertificateOutlined /> },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`shop-chip ${filter === tab.key ? 'active' : ''}`}
            style={{ padding: '8px 20px', fontSize: 13.5 }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Article Cards */}
      <Row gutter={[24, 24]}>
        {visible.map((article, idx) => (
          <Col xs={24} md={12} lg={8} key={article.id}>
            <ScrollReveal delay={(idx % 3) * 0.06} y={18} style={{ height: '100%' }}>
              <GlassCard
                hoverable
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', position: 'relative', background: 'var(--shop-img-bg)' }}>
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <Tag
                    bordered={false}
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      borderRadius: 9999,
                      background: 'rgba(80, 29, 61, 0.9)',
                      color: '#fdf7ec',
                      fontWeight: 700,
                      fontSize: 11,
                      padding: '2px 11px',
                    }}
                  >
                    {article.tag}
                  </Tag>
                </div>

                <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1, gap: 12 }}>
                  <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', fontWeight: 600 }}>
                    {article.readTime}
                  </span>
                  <h2
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      lineHeight: 1.32,
                      margin: 0,
                    }}
                  >
                    {article.title}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {article.excerpt}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {article.highlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          display: 'flex',
                          gap: 8,
                          alignItems: 'flex-start',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <CheckCircleFilled style={{ color: '#cb5423', marginTop: 3, fontSize: 13 }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--shop-divider)' }}>
                    <Link
                      to={`/shop?category=${encodeURIComponent(article.shopCategory)}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        color: 'var(--accent-color)',
                        fontWeight: 700,
                        fontSize: '0.86rem',
                        textDecoration: 'none',
                      }}
                    >
                      Explore {article.shopCategory} <ArrowRightOutlined style={{ fontSize: 12 }} />
                    </Link>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </Col>
        ))}
      </Row>

      {/* Bottom CTA */}
      <ScrollReveal y={20}>
        <div
          style={{
            marginTop: 64,
            padding: '38px 28px',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #3c142e 0%, #501d3d 60%, #a84019 100%)',
            textAlign: 'center',
            color: '#fdf7ec',
            boxShadow: '0 18px 44px rgba(80, 29, 61, 0.2)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              color: '#fdf7ec',
              marginBottom: 10,
            }}
          >
            Bring Homemade Warmth to Your Kitchen
          </h2>
          <p style={{ color: 'rgba(253, 247, 236, 0.86)', maxWidth: 560, margin: '0 auto 22px', fontSize: '0.95rem' }}>
            Explore our complete range of freshly packed pickles, podis, sweets, crunchy snacks, pure spices, and sprouted millet mixes.
          </p>
          <Link to="/shop" className="shop-btn-primary" style={{ height: 46, padding: '0 26px', fontSize: 14.5 }}>
            <ShoppingOutlined /> Shop All Products
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default Blog;
