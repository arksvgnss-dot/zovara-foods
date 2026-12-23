import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, Form, Input, Button, Divider, Empty, Modal, message } from 'antd';
import {
  PlusOutlined,
  MinusOutlined,
  DeleteOutlined,
  WhatsAppOutlined,
  CopyOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  EditOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useCart } from '../context/CartContext';
import { ProductImage } from '../components/shop/ProductImage';
import {
  SHOP_CONFIG,
  formatWhatsAppOrderMessage,
  buildWhatsAppUrl,
  type WhatsAppOrderPayload,
} from '../config/shopConfig';

const NOTE_STORAGE_KEY = 'zovara_order_note';

interface FormValues {
  name: string;
  phone: string;
  email?: string;
  address: string;
  note?: string;
}

export const Checkout: React.FC = () => {
  const { state, dispatch, totalPrice } = useCart();
  const navigate = useNavigate();
  const [form] = Form.useForm<FormValues>();

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [orderPayload, setOrderPayload] = useState<WhatsAppOrderPayload | null>(null);
  const [whatsappLaunched, setWhatsappLaunched] = useState(false);

  // Pre-fill optional note carried over from CartDrawer
  useEffect(() => {
    try {
      const savedNote = sessionStorage.getItem(NOTE_STORAGE_KEY);
      if (savedNote) {
        form.setFieldsValue({ note: savedNote });
      }
    } catch {
      // ignore storage errors
    }
  }, [form]);

  const finalTotal = totalPrice;
  const sym = SHOP_CONFIG.currencySymbol;

  const handleReviewOrder = async () => {
    try {
      const values = await form.validateFields();
      const payload: WhatsAppOrderPayload = {
        customerName: values.name,
        phone: values.phone,
        email: values.email,
        address: values.address,
        note: values.note,
        items: state.items.map((item) => ({
          name: item.name,
          weight: item.weight,
          packLabel: item.packLabel,
          quantity: item.quantity,
          price: item.price,
        })),
        subtotal: totalPrice,
        total: finalTotal,
      };
      setOrderPayload(payload);
      setWhatsappLaunched(false);
      setConfirmModalOpen(true);
    } catch {
      // Form validation highlights missing fields automatically
    }
  };

  const formattedMessage = orderPayload ? formatWhatsAppOrderMessage(orderPayload) : '';
  const whatsappUrl = formattedMessage ? buildWhatsAppUrl(formattedMessage) : '#';

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      message.success('Order summary copied to clipboard!');
    } catch {
      message.error('Could not copy automatically. Please select and copy the text.');
    }
  };

  const handleClearAndReturn = () => {
    dispatch({ type: 'CLEAR_CART' });
    try {
      sessionStorage.removeItem(NOTE_STORAGE_KEY);
    } catch {
      // ignore
    }
    setConfirmModalOpen(false);
    setOrderPayload(null);
    message.success('Cart cleared. Thank you for pre-ordering!');
    navigate('/shop');
  };

  if (state.items.length === 0 && !confirmModalOpen) {
    return (
      <div style={{ paddingTop: 140, paddingBottom: 100, minHeight: '75vh' }}>
        <div className="shop-wrapper">
          <div className="glass-panel" style={{ maxWidth: 520, margin: '0 auto', padding: '64px 28px', textAlign: 'center' }}>
            <Empty
              description={
                <span style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
                  Your cart is empty. Add homemade delights to proceed.
                </span>
              }
            >
              <Link to="/shop" className="shop-btn-primary" style={{ marginTop: 8 }}>
                Browse Zovara Foods Store
              </Link>
            </Empty>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 90, minHeight: '100vh' }}>
      {/* Header Banner */}
      <section className="shop-hero-banner" style={{ paddingBottom: 38 }}>
        <div className="shop-wrapper" style={{ position: 'relative', zIndex: 1 }}>
          <span className="shop-eyebrow">
            <WhatsAppOutlined /> Direct WhatsApp Checkout
          </span>
          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              color: '#ffffff',
              margin: '0 0 8px',
            }}
          >
            Checkout
          </h1>
          <p style={{ fontSize: 14.5, color: 'rgba(241, 248, 244, 0.85)', margin: 0 }}>
            No online payment required. Fill in your delivery details to send your order directly via WhatsApp.
          </p>
        </div>
      </section>

      <div className="shop-wrapper" style={{ marginTop: 30 }}>
        <Link
          to="/shop"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--shop-pill-active-text)',
            fontWeight: 600,
            fontSize: 13.5,
            textDecoration: 'none',
            marginBottom: 18,
          }}
        >
          <ArrowLeftOutlined /> Continue Shopping
        </Link>

        <Row gutter={[28, 28]}>
          {/* Left: Delivery Details Form */}
          <Col xs={24} md={14}>
            <div className="glass-panel" style={{ padding: 'clamp(18px, 4vw, 26px) clamp(14px, 4vw, 24px)', borderRadius: 22 }}>
              <h2
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  margin: '0 0 14px',
                }}
              >
                Delivery Details
              </h2>

              {/* Pre-Order & Delivery Highlight */}
              <div
                style={{
                  background: 'var(--shop-chip-gold-bg)',
                  border: '1px solid var(--shop-chip-gold-border)',
                  borderRadius: 14,
                  padding: '12px 14px',
                  marginBottom: 22,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                }}
              >
                <EnvironmentOutlined
                  style={{ fontSize: 18, color: 'var(--gold-color)', marginTop: 2, flexShrink: 0 }}
                />
                <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--shop-chip-gold-text)', display: 'block' }}>
                    FRESHLY MADE • {SHOP_CONFIG.deliveryArea}
                  </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Every jar and pack is prepared in small batches for authentic taste. Once you send your details on WhatsApp, our team will confirm stock, delivery charges, and dispatch timeline.
                  </span>
                </div>
              </div>

              <Form
                form={form}
                layout="vertical"
                size="large"
                className="shop-antd-form"
                onFinish={handleReviewOrder}
              >
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      name="name"
                      label="Full Name"
                      rules={[{ required: true, message: 'Please enter your full name' }]}
                    >
                      <Input placeholder="e.g., Priya Rajendran" />
                    </Form.Item>
                  </Col>

                  <Col xs={24} sm={12}>
                    <Form.Item
                      name="phone"
                      label="Phone Number"
                      rules={[
                        { required: true, message: 'Please enter your phone number' },
                        { pattern: /^[0-9]{10}$/, message: 'Enter a valid 10-digit mobile number' },
                      ]}
                    >
                      <Input prefix="+91" maxLength={10} placeholder="9876543210" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="email"
                  label="Email (Optional)"
                  rules={[{ type: 'email', message: 'Please enter a valid email address' }]}
                >
                  <Input placeholder="you@example.com" />
                </Form.Item>

                <Form.Item
                  name="address"
                  label="Delivery Address"
                  rules={[{ required: true, message: 'Please enter your complete delivery address' }]}
                >
                  <Input.TextArea
                    rows={3}
                    placeholder="Door No, Street, Landmark, City, State, Pincode..."
                  />
                </Form.Item>

                <Form.Item
                  name="note"
                  label={
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <EditOutlined style={{ color: 'var(--gold-color)' }} /> Order / Delivery Note (Optional)
                    </span>
                  }
                >
                  <Input.TextArea
                    rows={2}
                    maxLength={250}
                    showCount
                    placeholder="Preferred delivery date/time, gift packing, or special instructions..."
                  />
                </Form.Item>

                <Divider style={{ borderColor: 'var(--shop-divider)' }} />

                <div
                  className="checkout-cta-box"
                  style={{
                    background: 'var(--shop-surface-muted)',
                    border: '1px solid var(--shop-divider)',
                    borderRadius: 16,
                    padding: 'clamp(12px, 3.5vw, 18px)',
                    textAlign: 'center',
                  }}
                >
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    className="checkout-submit-btn"
                    icon={<WhatsAppOutlined style={{ fontSize: 18, flexShrink: 0 }} />}
                    style={{
                      background: 'var(--shop-btn-bg)',
                      color: 'var(--shop-btn-text)',
                      border: 'none',
                      minHeight: 52,
                      height: 'auto',
                      fontWeight: 700,
                      fontSize: 'clamp(13px, 3.6vw, 15.5px)',
                      lineHeight: 1.3,
                      padding: '12px 16px',
                      borderRadius: 9999,
                      boxShadow: 'var(--shop-btn-shadow)',
                      whiteSpace: 'normal',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                    }}
                  >
                    <span style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
                      Place Order via WhatsApp ({sym}
                      {finalTotal.toFixed(2)})
                    </span>
                  </Button>
                  <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-tertiary)' }}>
                    Opens an order preview popup first — then simply click <strong>Send</strong> in WhatsApp.
                  </div>
                </div>
              </Form>
            </div>
          </Col>

          {/* Right: Sticky Order Summary */}
          <Col xs={24} md={10}>
            <div className="checkout-sticky-summary">
              <div className="glass-panel" style={{ padding: '24px 22px', borderRadius: 22 }}>
                <h2
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    margin: '0 0 18px',
                  }}
                >
                  Order Summary ({state.items.reduce((s, i) => s + i.quantity, 0)} items)
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {state.items.map((item) => (
                    <div
                      key={`${item.id}-${item.weight}`}
                      style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'center',
                        paddingBottom: 12,
                        borderBottom: '1px solid var(--shop-divider)',
                      }}
                    >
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

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 13.5,
                            color: 'var(--text-primary)',
                            lineHeight: 1.3,
                          }}
                        >
                          {item.name}
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 2 }}>
                          {item.weight} • {sym}
                          {item.price} each
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginTop: 7,
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <div className="qty-stepper" style={{ padding: '2px 8px', gap: 8 }}>
                              <button
                                type="button"
                                disabled={item.quantity <= 1}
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
                              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                                {item.quantity}
                              </span>
                              <button
                                type="button"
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
                                padding: 4,
                              }}
                            >
                              <DeleteOutlined style={{ fontSize: 13 }} />
                            </button>
                          </div>

                          <span style={{ fontWeight: 800, fontSize: 14, color: 'var(--shop-price-color)' }}>
                            {sym}
                            {(item.price * item.quantity).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                      Order Total
                    </span>
                    <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--shop-price-color)' }}>
                      {sym}
                      {finalTotal.toFixed(2)}
                    </span>
                  </div>
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      background: 'var(--shop-surface-muted)',
                      border: '1px solid var(--shop-divider)',
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                      fontStyle: 'italic',
                    }}
                  >
                    Note: {SHOP_CONFIG.deliveryNote}.
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* WhatsApp Confirmation Modal */}
      <Modal
        open={confirmModalOpen}
        onCancel={() => setConfirmModalOpen(false)}
        footer={null}
        centered
        width={580}
        className="shop-antd-modal"
        title={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 700 }}>
            <WhatsAppOutlined style={{ color: 'var(--gold-color)', fontSize: 22 }} />
            Confirm &amp; Send Order on WhatsApp
          </span>
        }
      >
        {orderPayload && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: 'var(--shop-chip-gold-bg)',
                border: '1px solid var(--shop-chip-gold-border)',
                color: 'var(--shop-chip-gold-text)',
                fontSize: 12.5,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ClockCircleOutlined />
              <span>{SHOP_CONFIG.preOrderNotice}</span>
            </div>

            {/* Structured Order Preview */}
            <div
              style={{
                background: 'var(--shop-surface-muted)',
                border: '1px solid var(--shop-divider)',
                borderRadius: 14,
                padding: '14px 16px',
                fontSize: 13,
                color: 'var(--text-primary)',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--gold-color)' }}>
                Customer Details
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 12 }}>
                <div><strong>Name:</strong> {orderPayload.customerName}</div>
                <div><strong>Phone:</strong> +91 {orderPayload.phone}</div>
                {orderPayload.email && <div><strong>Email:</strong> {orderPayload.email}</div>}
                <div><strong>Address:</strong> {orderPayload.address}</div>
                {orderPayload.note && <div><strong>Note:</strong> {orderPayload.note}</div>}
              </div>

              <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--gold-color)' }}>
                Items Ordered
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                {orderPayload.items.map((item, idx) => (
                  <div
                    key={`${item.name}-${item.weight}-${idx}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      paddingBottom: 5,
                      borderBottom: '1px dashed var(--shop-divider)',
                    }}
                  >
                    <span>
                      {idx + 1}. <strong>{item.name}</strong> ({item.weight}) × {item.quantity}
                    </span>
                    <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {sym}
                      {(item.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 16,
                    fontWeight: 800,
                    color: 'var(--shop-price-color)',
                    paddingTop: 6,
                    borderTop: '1px solid var(--shop-divider)',
                  }}
                >
                  <span>Order Total</span>
                  <span>
                    {sym}
                    {orderPayload.total.toFixed(2)}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                  Note: {SHOP_CONFIG.deliveryNote}.
                </div>
              </div>
            </div>

            {!whatsappLaunched ? (
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Click below to open WhatsApp with your complete order pre-filled for{' '}
                <strong>{SHOP_CONFIG.whatsappDisplay}</strong>. Simply tap <strong>Send</strong> in WhatsApp to confirm!
              </p>
            ) : (
              <div
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  background: 'var(--shop-success-bg)',
                  border: '1px solid var(--shop-success-border)',
                  color: 'var(--shop-success-text)',
                  fontSize: 13,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  lineHeight: 1.5,
                }}
              >
                <CheckCircleOutlined style={{ fontSize: 17, color: 'var(--shop-success-text)', flexShrink: 0 }} />
                <span>
                  WhatsApp opened! Tap <strong>Send</strong> inside WhatsApp to complete your order, then clear your cart below.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setWhatsappLaunched(true)}
                className="shop-btn-whatsapp"
                style={{
                  width: '100%',
                  minHeight: 48,
                  height: 'auto',
                  padding: '11px 16px',
                  fontSize: 'clamp(13.5px, 3.6vw, 15px)',
                  whiteSpace: 'normal',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                <WhatsAppOutlined style={{ fontSize: 19 }} /> Send Order on WhatsApp
              </a>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="shop-btn-secondary"
                  style={{ flex: 1, height: 40 }}
                >
                  <CopyOutlined /> Copy Order Details
                </button>
                {whatsappLaunched ? (
                  <button
                    type="button"
                    onClick={handleClearAndReturn}
                    className="shop-btn-primary"
                    style={{ flex: 1, height: 40 }}
                  >
                    <CheckCircleOutlined /> Clear Cart &amp; Return to Shop
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmModalOpen(false)}
                    className="shop-btn-secondary"
                    style={{ flex: 1, height: 40 }}
                  >
                    Edit Details
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Checkout;
