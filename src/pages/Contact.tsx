import React, { useState } from 'react';
import { Row, Col, Form, Input, Button, message } from 'antd';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  InstagramOutlined,
  CheckCircleOutlined,
  WhatsAppOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { GlassCard } from '../components/GlassCard';
import { SEOHead, SITE_URL } from '../components/SEOHead';
import { buildWhatsAppUrl, SHOP_CONFIG } from '../config/shopConfig';

interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  const handleSubmit = (values: ContactFormValues) => {
    const formatted = [
      `*New Inquiry — ${SHOP_CONFIG.brandName}*`,
      '',
      `• Name: ${values.name.trim()}`,
      `• Phone: ${values.phone.trim()}`,
      `• Email: ${values.email.trim()}`,
      `• Message: ${values.message.trim()}`,
      '',
      `Please get back to me. Thank you!`,
    ].join('\n');

    const url = buildWhatsAppUrl(formatted);
    setLastWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    message.success(`Opening WhatsApp chat with ${SHOP_CONFIG.brandName}!`);
    form.resetFields();
  };

  return (
    <div className="page-container fade-in">
      <SEOHead
        title="Contact Us – Get in Touch"
        description="Reach Zovara Foods for orders, festive gift hampers, bulk inquiries, or product questions. Connect via WhatsApp, phone, or email."
        keywords="contact Zovara Foods, homemade pickles order, bulk sweets order, Zovara Foods WhatsApp"
        canonical="/contact"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${SHOP_CONFIG.brandName}`,
          url: `${SITE_URL}/contact`,
          mainEntity: {
            '@type': 'Organization',
            name: SHOP_CONFIG.brandName,
            telephone: `+${SHOP_CONFIG.whatsappNumber}`,
            email: SHOP_CONFIG.email,
          },
        }}
      />

      <h1 className="page-title">Contact Us</h1>
      <p className="page-subtitle">
        Have a question about our pickles, podis, sweets, or bulk gifting orders? Reach out anytime — we&apos;d love to hear from you.
      </p>

      <Row gutter={[32, 36]} style={{ position: 'relative', zIndex: 2 }}>
        <Col xs={24} lg={10}>
          <GlassCard hoverable={false} style={{ height: '100%', padding: '32px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.55rem',
                color: 'var(--text-primary)',
                marginBottom: '24px',
                fontWeight: 700,
              }}
            >
              Get in Touch
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <EnvironmentOutlined style={{ color: '#cb5423', fontSize: '19px', marginTop: '3px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    Service Area
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: 0 }}>
                    {SHOP_CONFIG.deliveryArea}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <ClockCircleOutlined style={{ color: '#cb5423', fontSize: '19px', marginTop: '3px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    Kitchen Hours
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: 0 }}>
                    Monday – Saturday, 9:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <PhoneOutlined style={{ color: '#cb5423', fontSize: '19px', marginTop: '3px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    Phone &amp; WhatsApp
                  </h4>
                  <a
                    href={`tel:+${SHOP_CONFIG.whatsappNumber}`}
                    style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}
                  >
                    {SHOP_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <MailOutlined style={{ color: '#cb5423', fontSize: '19px', marginTop: '3px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    Email
                  </h4>
                  <a
                    href={`mailto:${SHOP_CONFIG.email}`}
                    style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}
                  >
                    {SHOP_CONFIG.email}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <InstagramOutlined style={{ color: '#cb5423', fontSize: '19px', marginTop: '3px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                    Instagram
                  </h4>
                  <a
                    href={SHOP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}
                  >
                    @{SHOP_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>
        </Col>

        <Col xs={24} lg={14}>
          <GlassCard hoverable={false} style={{ padding: '32px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.55rem',
                color: 'var(--text-primary)',
                marginBottom: '20px',
                fontWeight: 700,
              }}
            >
              Send us a Message
            </h2>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <CheckCircleOutlined style={{ fontSize: '48px', color: '#cb5423', marginBottom: '16px' }} />
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                  WhatsApp Ready!
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '22px' }}>
                  Your message is pre-filled for <strong>{SHOP_CONFIG.whatsappDisplay}</strong>. Tap <strong>Send</strong> in WhatsApp to connect with us.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shop-btn-whatsapp"
                    style={{ height: 42, padding: '0 22px' }}
                  >
                    <WhatsAppOutlined /> Open WhatsApp Again
                  </a>
                  <Button
                    type="default"
                    className="glass-btn"
                    onClick={() => setSubmitted(false)}
                    style={{ height: 42, borderRadius: 9999, background: 'var(--glass-bg)', color: 'var(--text-primary)' }}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark={false}>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Name</span>}
                      name="name"
                      rules={[{ required: true, message: 'Please enter your name' }]}
                    >
                      <Input className="glass-input" placeholder="Your Full Name" style={{ height: '44px' }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label={<span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Phone Number</span>}
                      name="phone"
                      rules={[
                        { required: true, message: 'Please enter your phone number' },
                        { pattern: /^[+\d\s-]{10,16}$/, message: 'Enter a valid phone number' },
                      ]}
                    >
                      <Input className="glass-input" placeholder="+91 98765 43210" style={{ height: '44px' }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  label={<span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Email Address</span>}
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email address' },
                    { type: 'email', message: 'Please enter a valid email address' },
                  ]}
                >
                  <Input className="glass-input" placeholder="you@example.com" style={{ height: '44px' }} />
                </Form.Item>

                <Form.Item
                  label={<span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Message</span>}
                  name="message"
                  rules={[{ required: true, message: 'Please enter your message' }]}
                >
                  <Input.TextArea
                    className="glass-input"
                    placeholder="Ask about products, custom gift boxes, bulk orders, or delivery..."
                    rows={4}
                  />
                </Form.Item>

                <Form.Item style={{ margin: 0 }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<WhatsAppOutlined style={{ fontSize: 18 }} />}
                    style={{
                      height: '48px',
                      width: '100%',
                      borderRadius: '9999px',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      background: 'var(--shop-btn-bg)',
                      border: 'none',
                      color: 'var(--shop-btn-text)',
                      boxShadow: 'var(--shop-btn-shadow)',
                    }}
                  >
                    Send Inquiry on WhatsApp
                  </Button>
                </Form.Item>
              </Form>
            )}
          </GlassCard>
        </Col>
      </Row>
    </div>
  );
};

export default Contact;
