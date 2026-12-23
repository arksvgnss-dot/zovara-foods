import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CloseOutlined,
  DeleteOutlined,
  PlusOutlined,
  MinusOutlined,
  ShoppingOutlined,
  ArrowRightOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { useCart } from '../../context/CartContext';
import { SHOP_CONFIG } from '../../config/shopConfig';
import { ProductImage } from './ProductImage';

const NOTE_STORAGE_KEY = 'zovara_order_note';

export const CartDrawer: React.FC = () => {
  const { state, dispatch, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const [orderNote, setOrderNote] = useState('');
  const [showNote, setShowNote] = useState(false);

  // Sync optional order note from sessionStorage
  useEffect(() => {
    if (!state.isOpen) return;
    try {
      const saved = sessionStorage.getItem(NOTE_STORAGE_KEY);
      if (saved) {
        setOrderNote(saved);
        setShowNote(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [state.isOpen]);

  const handleNoteChange = (val: string) => {
    setOrderNote(val);
    try {
      if (val.trim()) {
        sessionStorage.setItem(NOTE_STORAGE_KEY, val.trim());
      } else {
        sessionStorage.removeItem(NOTE_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (state.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [state.isOpen]);

  // ESC closes drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isOpen) {
        dispatch({ type: 'CLOSE_CART' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.isOpen, dispatch]);

  if (!state.isOpen) return null;

  const finalPrice = totalPrice;
  const sym = SHOP_CONFIG.currencySymbol;

  const handleProceedToCheckout = () => {
    dispatch({ type: 'CLOSE_CART' });
    navigate('/checkout');
  };

  return (
    <div
      className="cart-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dispatch({ type: 'CLOSE_CART' });
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div className="cart-drawer-panel">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderBottom: '1px solid var(--shop-divider)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'var(--shop-pill-active-bg)',
                border: '1px solid var(--shop-pill-active-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--shop-pill-active-text)',
                fontSize: 16,
              }}
            >
              <ShoppingOutlined />
            </div>
            <div>
              <h2
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Your Cart
              </h2>
              <span style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'} • {SHOP_CONFIG.preOrderBadge}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch({ type: 'CLOSE_CART' })}
            aria-label="Close cart drawer"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'var(--shop-surface-muted)',
              border: '1px solid var(--shop-divider)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
          >
            <CloseOutlined style={{ fontSize: 13 }} />
          </button>
        </div>

        {/* Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
          {state.items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 18px' }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  background: 'var(--shop-pill-active-bg)',
                  border: '1px solid var(--shop-pill-active-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--shop-pill-active-text)',
                  fontSize: 28,
                  margin: '0 auto 16px',
                }}
              >
                <ShoppingOutlined />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
                Your cart is empty
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 13.5,
                  maxWidth: 260,
                  margin: '0 auto 22px',
                  lineHeight: 1.55,
                }}
              >
                Explore homemade pickles, aromatic podis, traditional sweets, crunchy snacks, and healthy millet mixes.
              </p>
              <button
                type="button"
                className="shop-btn-primary"
                onClick={() => {
                  dispatch({ type: 'CLOSE_CART' });
                  navigate('/shop');
                }}
                style={{ padding: '10px 22px' }}
              >
                Explore Our Store
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {state.items.map((item) => (
                <div
                  key={`${item.id}-${item.weight}`}
                  style={{
                    display: 'flex',
                    gap: 11,
                    padding: '10px',
                    borderRadius: 14,
                    background: 'var(--shop-subtle-card)',
                    border: '1px solid var(--shop-divider)',
                    alignItems: 'center',
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 10,
                      overflow: 'hidden',
                      flexShrink: 0,
                      background: 'var(--shop-img-bg)',
                    }}
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: 13.5,
                          color: 'var(--text-primary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                        title={item.name}
                      >
                        {item.name}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: 'REMOVE_ITEM',
                            payload: { id: item.id, weight: item.weight },
                          })
                        }
                        aria-label={`Remove ${item.name}`}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-tertiary)',
                          cursor: 'pointer',
                          padding: 2,
                          display: 'flex',
                        }}
                      >
                        <DeleteOutlined style={{ fontSize: 13 }} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          color: 'var(--shop-chip-gold-text)',
                          background: 'var(--shop-chip-gold-bg)',
                          border: '1px solid var(--shop-chip-gold-border)',
                          padding: '1px 7px',
                          borderRadius: 9999,
                        }}
                      >
                        {item.weight}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                        {item.category}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 2,
                      }}
                    >
                      <div className="qty-stepper" style={{ padding: '2px 8px', gap: 8 }}>
                        <button
                          type="button"
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QTY',
                              payload: {
                                id: item.id,
                                weight: item.weight,
                                qty: item.quantity - 1,
                              },
                            })
                          }
                        >
                          <MinusOutlined style={{ fontSize: 10 }} />
                        </button>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            minWidth: 16,
                            textAlign: 'center',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QTY',
                              payload: {
                                id: item.id,
                                weight: item.weight,
                                qty: item.quantity + 1,
                              },
                            })
                          }
                        >
                          <PlusOutlined style={{ fontSize: 10 }} />
                        </button>
                      </div>

                      <div
                        style={{
                          fontWeight: 800,
                          fontSize: 14,
                          color: 'var(--shop-price-color)',
                        }}
                      >
                        {sym}
                        {(item.price * item.quantity).toFixed(0)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional Order / Delivery Note */}
              <div style={{ marginTop: 6 }}>
                <button
                  type="button"
                  onClick={() => setShowNote((p) => !p)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'none',
                    border: 'none',
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--gold-color)',
                    cursor: 'pointer',
                    padding: '4px 0',
                    fontFamily: 'inherit',
                  }}
                >
                  <EditOutlined />
                  {showNote ? 'Hide delivery / order note' : '+ Add Order / Delivery Note (Optional)'}
                </button>
                {showNote && (
                  <textarea
                    value={orderNote}
                    onChange={(e) => handleNoteChange(e.target.value)}
                    placeholder="Preferred delivery date/time, gift packing, or special instructions..."
                    rows={2}
                    maxLength={200}
                    style={{
                      width: '100%',
                      marginTop: 6,
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1px solid var(--shop-pill-border)',
                      background: 'var(--shop-subtle-card)',
                      color: 'var(--text-primary)',
                      fontSize: 12.5,
                      fontFamily: 'inherit',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {state.items.length > 0 && (
          <div
            style={{
              padding: '14px 18px 18px',
              background: 'var(--shop-surface-strong)',
              borderTop: '1px solid var(--shop-divider)',
              boxShadow: '0 -6px 20px rgba(0, 0, 0, 0.06)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
                Order Total
              </span>
              <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--shop-price-color)' }}>
                {sym}
                {finalPrice.toFixed(2)}
              </span>
            </div>

            <div
              style={{
                fontSize: 11.5,
                color: 'var(--text-tertiary)',
                marginBottom: 12,
                fontStyle: 'italic',
              }}
            >
              Note: {SHOP_CONFIG.deliveryNote}.
            </div>

            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="shop-btn-primary"
              style={{ width: '100%', height: 44, fontSize: 14.5 }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRightOutlined />
            </button>
            <div
              style={{
                textAlign: 'center',
                fontSize: 11,
                color: 'var(--text-tertiary)',
                marginTop: 7,
              }}
            >
              No online payment needed • Confirm via WhatsApp
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
