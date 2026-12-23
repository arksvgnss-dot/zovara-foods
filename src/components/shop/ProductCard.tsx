import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingOutlined,
  HeartOutlined,
  HeartFilled,
  PlusOutlined,
  MinusOutlined,
  CheckOutlined,
  StarFilled,
} from '@ant-design/icons';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { SHOP_CONFIG } from '../../config/shopConfig';
import { ProductImage } from './ProductImage';
import type { Product } from '../../data/products';

const FLAVOUR_BADGE_CLASS: Record<string, string> = {
  'Spicy & Tangy': 'pc-badge-spicy',
  'Sweet & Traditional': 'pc-badge-combo',
  'Crispy & Savory': 'pc-badge-earthy',
  'Healthy & Millet': 'pc-badge-mild',
  'Aromatic & Herbal': 'pc-badge-powder',
  'Non-Veg Special': 'pc-badge-earthy',
};

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, view = 'grid' }) => {
  const { state, dispatch } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const [selectedWeight, setSelectedWeight] = useState<string>(product.variants[0]?.weight || '');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.weight === selectedWeight) || product.variants[0];
  const inWishlist = isInWishlist(product.id);

  const cartItem = state.items.find(
    (i) => i.id === product.id && i.weight === selectedVariant?.weight
  );
  const quantity = cartItem?.quantity || 0;
  const sym = SHOP_CONFIG.currencySymbol;

  const primaryTag = product.flavourProfiles[0];
  const badgeClass = primaryTag ? FLAVOUR_BADGE_CLASS[primaryTag] || 'pc-badge-mild' : 'pc-badge-mild';

  const handleCardClick = () => {
    const sel = window.getSelection();
    if (sel && sel.toString().length > 0) return;
    navigate(`/shop/${product.id}`);
  };

  const handleAddToCart = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!selectedVariant) return;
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
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1200);
  };

  const handleIncrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({
      type: 'UPDATE_QTY',
      payload: { id: product.id, weight: selectedVariant.weight, qty: quantity + 1 },
    });
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity <= 1) {
      dispatch({
        type: 'REMOVE_ITEM',
        payload: { id: product.id, weight: selectedVariant.weight },
      });
    } else {
      dispatch({
        type: 'UPDATE_QTY',
        payload: { id: product.id, weight: selectedVariant.weight, qty: quantity - 1 },
      });
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={`shop-card ${view === 'list' ? 'list-view' : ''}`}
    >
      {/* Image */}
      <div className="shop-card-img-wrap">
        <ProductImage src={product.image} alt={product.name} className="shop-card-img" />

        {product.popular && (
          <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(253, 247, 236, 0.94)',
                color: '#501d3d',
                border: '1px solid rgba(203, 84, 35, 0.35)',
                borderRadius: 9999,
                padding: '3px 10px',
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.03em',
                boxShadow: '0 2px 8px rgba(80, 29, 61, 0.14)',
              }}
            >
              <StarFilled style={{ color: '#cb5423', fontSize: 10 }} /> Bestseller
            </span>
          </div>
        )}

        <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
          <button
            type="button"
            className="shop-icon-circle"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            style={{ color: inWishlist ? '#cb5423' : '#501d3d' }}
          >
            {inWishlist ? <HeartFilled /> : <HeartOutlined />}
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        style={{
          padding: '16px 18px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          gap: 12,
        }}
      >
        <div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
            <span className={`pc-badge ${badgeClass}`}>{product.category}</span>
            {primaryTag && (
              <span
                style={{
                  display: 'inline-block',
                  background: 'var(--shop-surface-muted)',
                  color: 'var(--text-tertiary)',
                  borderRadius: 9999,
                  padding: '2.5px 8px',
                  fontSize: 10,
                  fontWeight: 600,
                }}
              >
                {primaryTag}
              </span>
            )}
          </div>

          <Link
            to={`/shop/${product.id}`}
            onClick={(e) => e.stopPropagation()}
            style={{ textDecoration: 'none' }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: '0 0 6px',
                lineHeight: 1.32,
              }}
            >
              {product.name}
            </h3>
          </Link>

          <p
            style={{
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              margin: 0,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.description}
          </p>
        </div>

        {/* Variants & Action Footer */}
        <div>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}
          >
            {product.variants.map((v) => {
              const isSelected = selectedWeight === v.weight;
              return (
                <button
                  key={v.weight}
                  type="button"
                  className={`variant-pill ${isSelected ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedWeight(v.weight);
                  }}
                >
                  {v.weight}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              paddingTop: 10,
              borderTop: '1px solid var(--shop-divider)',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 10,
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  display: 'block',
                  fontWeight: 600,
                }}
              >
                {selectedVariant?.weight} Pack
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: 'var(--shop-price-color)',
                  lineHeight: 1.15,
                }}
              >
                {sym}
                {selectedVariant?.price}
              </span>
            </div>

            {quantity === 0 ? (
              <button
                type="button"
                className="shop-btn-primary"
                onClick={handleAddToCart}
                style={{ padding: '8px 16px', fontSize: 13 }}
              >
                {addedFeedback ? (
                  <>
                    <CheckOutlined /> Added
                  </>
                ) : (
                  <>
                    <ShoppingOutlined /> Add
                  </>
                )}
              </button>
            ) : (
              <div className="qty-stepper" onClick={(e) => e.stopPropagation()}>
                <button type="button" onClick={handleDecrease} aria-label="Decrease quantity">
                  <MinusOutlined />
                </button>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 13.5,
                    color: 'var(--shop-pill-active-text)',
                    minWidth: 16,
                    textAlign: 'center',
                  }}
                >
                  {quantity}
                </span>
                <button type="button" onClick={handleIncrease} aria-label="Increase quantity">
                  <PlusOutlined />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
