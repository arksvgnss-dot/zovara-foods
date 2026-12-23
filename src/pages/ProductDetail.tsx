import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { message } from 'antd';
import {
  ArrowLeftOutlined,
  ShoppingOutlined,
  PlusOutlined,
  MinusOutlined,
  HeartOutlined,
  HeartFilled,
  ShareAltOutlined,
  WhatsAppOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/shop/ProductCard';
import { ProductImage } from '../components/shop/ProductImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SEOHead, SITE_URL } from '../components/SEOHead';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  SHOP_CONFIG,
  buildBulkEnquiryUrl,
  buildSingleProductEnquiryUrl,
} from '../config/shopConfig';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedWeight, setSelectedWeight] = useState<string>(
    product?.variants[0]?.weight || ''
  );

  useEffect(() => {
    if (product) {
      setSelectedWeight(product.variants[0]?.weight || '');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="page-container" style={{ textAlign: 'center' }}>
        <div className="glass-panel" style={{ maxWidth: 500, margin: '0 auto', padding: '56px 28px' }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>
            Product Not Found
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 22 }}>
            This item could not be found in our store. Explore our full homemade foods collection.
          </p>
          <Link to="/shop" className="shop-btn-primary">
            <ArrowLeftOutlined /> Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const selectedVariant =
    product.variants.find((v) => v.weight === selectedWeight) || product.variants[0];
  const isBulk = Boolean(selectedVariant?.isCallForPrice);
  const inWishlist = isInWishlist(product.id);
  const cartItem = state.items.find(
    (i) => i.id === product.id && i.weight === selectedVariant?.weight
  );
  const quantity = cartItem?.quantity || 0;
  const sym = SHOP_CONFIG.currencySymbol;

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        p.flavourProfiles.some((f) => product.flavourProfiles.includes(f)))
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedVariant || selectedVariant.isCallForPrice) return;
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        category: product.category,
        flavourProfiles: product.flavourProfiles,
        price: selectedVariant.price,
        image: product.image,
        weight: selectedVariant.weight,
        packLabel: selectedVariant.label,
        quantity: 1,
      },
    });
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | ${SHOP_CONFIG.brandName}`,
          text: `Check out ${product.name} from ${SHOP_CONFIG.brandName}!`,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      message.success('Product link copied!');
    } catch {
      message.info('Copy the URL from your browser address bar.');
    }
  };

  const pricedVariants = product.variants.filter((v) => !v.isCallForPrice && v.price > 0);
  const lowPrice = pricedVariants.length ? Math.min(...pricedVariants.map((v) => v.price)) : 0;
  const highPrice = pricedVariants.length ? Math.max(...pricedVariants.map((v) => v.price)) : 0;

  const productStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: 'Zovara Foods',
    },
    ...(pricedVariants.length > 0
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice,
            highPrice,
            offerCount: pricedVariants.length,
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}/shop/${product.id}`,
          },
        }
      : {}),
  };

  return (
    <div style={{ paddingTop: 126, paddingBottom: 90, minHeight: '100vh' }}>
      <SEOHead
        title={`${product.name} – Buy Online`}
        description={`${product.name} (${product.category}). ${product.description} Order fresh from Zovara Foods${
          lowPrice > 0 ? ` starting at ₹${lowPrice}.` : '.'
        }`}
        keywords={`${product.name}, Zovara Foods, ${product.category}, homemade Indian food, ${product.flavourProfiles.join(', ')}`}
        canonical={`/shop/${product.id}`}
        ogImage={product.image}
        ogImageAlt={`${product.name} – Zovara Foods`}
        ogType="product"
        structuredData={productStructuredData}
      />
      <div className="shop-wrapper">
        {/* Breadcrumb */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 22,
            fontSize: 13,
            color: 'var(--text-tertiary)',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/shop"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--shop-pill-active-text)',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <ArrowLeftOutlined /> Back to Shop
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
          >
            {product.category}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Main 2-Column Layout */}
        <div className="shop-detail-grid">
          {/* Left: Product Image */}
          <div
            className="glass-panel"
            style={{
              position: 'relative',
              borderRadius: 24,
              overflow: 'hidden',
              background: 'var(--shop-img-bg)',
              aspectRatio: '4 / 3',
            }}
          >
            <ProductImage
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <span
              style={{
                position: 'absolute',
                top: 16,
                left: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(80, 29, 61, 0.9)',
                color: '#ffdfc8',
                border: '1px solid rgba(224, 107, 57, 0.5)',
                borderRadius: 9999,
                padding: '5px 12px',
                fontSize: 11.5,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <ClockCircleOutlined /> {SHOP_CONFIG.preOrderBadge}
            </span>
          </div>

          {/* Right: Details & Purchase Controls */}
          <div className="glass-panel" style={{ padding: '28px 26px', borderRadius: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                <span className="shop-chip shop-chip-sm active">{product.category}</span>
                {product.flavourProfiles.map((f) => (
                  <span
                    key={f}
                    style={{
                      background: 'var(--shop-chip-gold-bg)',
                      color: 'var(--shop-chip-gold-text)',
                      border: '1px solid var(--shop-chip-gold-border)',
                      borderRadius: 9999,
                      padding: '4px 11px',
                      fontSize: 11.5,
                      fontWeight: 700,
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="shop-icon-circle"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  style={{ color: inWishlist ? '#cb5423' : '#501d3d' }}
                >
                  {inWishlist ? <HeartFilled /> : <HeartOutlined />}
                </button>
                <button
                  type="button"
                  className="shop-icon-circle"
                  onClick={handleShare}
                  aria-label="Share product"
                >
                  <ShareAltOutlined />
                </button>
              </div>
            </div>

            <h1
              style={{
                fontSize: 'clamp(24px, 3vw, 34px)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                margin: '0 0 10px',
                lineHeight: 1.2,
              }}
            >
              {product.name}
            </h1>

            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 18 }}>
              {product.description}
            </p>

            {product.ingredients && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 14,
                  background: 'var(--shop-surface-muted)',
                  border: '1px solid var(--shop-divider)',
                  marginBottom: 20,
                  fontSize: 13.5,
                  color: 'var(--text-primary)',
                }}
              >
                <strong style={{ color: 'var(--gold-color)' }}>Combination Includes:</strong>{' '}
                {product.ingredients.join(', ')}
              </div>
            )}

            {/* Pack Tier Selector */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>
                Choose Pack Size:
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
                  gap: 10,
                }}
              >
                {product.variants.map((v) => {
                  const isActive = selectedWeight === v.weight;
                  return (
                    <button
                      key={v.weight}
                      type="button"
                      onClick={() => setSelectedWeight(v.weight)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 12px',
                        borderRadius: 14,
                        border: isActive
                          ? '1.5px solid var(--shop-pill-active-border)'
                          : '1px solid var(--shop-divider)',
                        background: isActive
                          ? 'var(--shop-pill-active-bg)'
                          : 'var(--shop-subtle-card)',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)' }}>
                        {v.weight}
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: v.isCallForPrice ? 'var(--shop-chip-gold-text)' : 'var(--shop-price-color)',
                          margin: '2px 0',
                        }}
                      >
                        {v.isCallForPrice ? 'Call for price' : `${sym}${v.price}`}
                      </div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-tertiary)', lineHeight: 1.3 }}>
                        {v.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pre-Order Notice */}
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 14,
                background: 'var(--shop-chip-gold-bg)',
                border: '1px solid var(--shop-chip-gold-border)',
                color: 'var(--shop-chip-gold-text)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12.5,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              <ClockCircleOutlined style={{ fontSize: 15 }} />
              <span>{SHOP_CONFIG.preOrderNotice}</span>
            </div>

            {/* Price & Action Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
                flexWrap: 'wrap',
                paddingTop: 16,
                borderTop: '1px solid var(--shop-divider)',
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {selectedVariant?.weight} Price
                </div>
                <div
                  style={{
                    fontSize: isBulk ? 20 : 28,
                    fontWeight: 800,
                    color: isBulk ? 'var(--shop-chip-gold-text)' : 'var(--shop-price-color)',
                  }}
                >
                  {isBulk ? 'Call for Price' : `${sym}${selectedVariant?.price}`}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
                {isBulk ? (
                  <a
                    href={buildBulkEnquiryUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shop-btn-whatsapp"
                    style={{ height: 46, padding: '0 22px', fontSize: 14 }}
                  >
                    <WhatsAppOutlined style={{ fontSize: 17 }} /> Enquire Bulk on WhatsApp
                  </a>
                ) : quantity === 0 ? (
                  <button
                    type="button"
                    className="shop-btn-primary"
                    onClick={handleAddToCart}
                    style={{ height: 46, padding: '0 26px', fontSize: 14.5 }}
                  >
                    <ShoppingOutlined /> Add to Cart
                  </button>
                ) : (
                  <div className="qty-stepper" style={{ height: 46, padding: '0 16px', gap: 14 }}>
                    <button
                      type="button"
                      onClick={() =>
                        quantity <= 1
                          ? dispatch({
                              type: 'REMOVE_ITEM',
                              payload: { id: product.id, weight: selectedVariant.weight },
                            })
                          : dispatch({
                              type: 'UPDATE_QTY',
                              payload: {
                                id: product.id,
                                weight: selectedVariant.weight,
                                qty: quantity - 1,
                              },
                            })
                      }
                      aria-label="Decrease quantity"
                    >
                      <MinusOutlined />
                    </button>
                    <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--shop-pill-active-text)' }}>
                      {quantity} in cart
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_QTY',
                          payload: {
                            id: product.id,
                            weight: selectedVariant.weight,
                            qty: quantity + 1,
                          },
                        })
                      }
                      aria-label="Increase quantity"
                    >
                      <PlusOutlined />
                    </button>
                  </div>
                )}

                {!isBulk && (
                  <a
                    href={buildSingleProductEnquiryUrl(
                      product.name,
                      selectedVariant?.weight,
                      selectedVariant?.price
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shop-btn-whatsapp"
                    style={{ height: 46, padding: '0 18px', fontSize: 13.5 }}
                  >
                    <WhatsAppOutlined /> Quick Ask
                  </a>
                )}
              </div>
            </div>

            {/* Trust Highlights */}
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: '1px solid var(--shop-divider)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: 12,
                fontSize: 12.5,
                color: 'var(--text-secondary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircleOutlined style={{ color: '#cb5423' }} /> Fresh Small-Batch Kitchen
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <SafetyCertificateOutlined style={{ color: 'var(--primary-color)' }} /> Pure Quality Ingredients
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <EnvironmentOutlined style={{ color: '#cb5423' }} /> {SHOP_CONFIG.deliveryArea}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: 64 }}>
            <h2
              style={{
                fontSize: 'clamp(20px, 2.5vw, 26px)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 20,
              }}
            >
              You May Also Like
            </h2>
            <div className="shop-grid">
              {relatedProducts.map((item, idx) => (
                <ScrollReveal key={item.id} delay={(idx % 4) * 0.06} y={20} style={{ height: '100%' }}>
                  <ProductCard product={item} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
