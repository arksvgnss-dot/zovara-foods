export const SHOP_CONFIG = {
  brandName: 'Zovara Foods',
  tagline: 'Authentic Homemade Taste, Crafted with Care',
  // Update these with Zovara Foods' official contact details
  whatsappNumber: '919000000000',
  whatsappDisplay: '+91 90000 00000',
  email: 'hello@zovarafoods.com',
  instagramHandle: 'zovarafoods',
  instagramUrl: 'https://www.instagram.com/zovarafoods',
  locationShort: 'India — Nationwide Delivery',
  addressLines: [
    'Zovara Foods Kitchen & Store',
    'Update your street address here',
    'City, State – PIN Code, India',
  ],
  currencySymbol: '₹',
  preOrderBadge: 'Freshly Made',
  preOrderNotice: 'Freshly prepared in small batches • Hygienically packed to preserve authentic taste',
  deliveryArea: 'Pan-India & Local Express Delivery',
  deliveryNote: 'Delivery charges will be confirmed at final WhatsApp confirmation',
  pageSize: 12,
};

export interface WhatsAppOrderItem {
  name: string;
  weight: string;
  packLabel?: string;
  quantity: number;
  price: number;
}

export interface WhatsAppOrderPayload {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  note?: string;
  items: WhatsAppOrderItem[];
  subtotal: number;
  total: number;
}

export function formatWhatsAppOrderMessage(order: WhatsAppOrderPayload): string {
  const sym = SHOP_CONFIG.currencySymbol;
  const lines: string[] = [
    `*New Order — ${SHOP_CONFIG.brandName}*`,
    '',
    `*Customer Details:*`,
    `• Name: ${order.customerName.trim()}`,
    `• Phone: +91 ${order.phone.trim()}`,
  ];

  if (order.email && order.email.trim()) {
    lines.push(`• Email: ${order.email.trim()}`);
  }
  lines.push(`• Address: ${order.address.trim()}`);
  if (order.note && order.note.trim()) {
    lines.push(`• Note: ${order.note.trim()}`);
  }

  lines.push('', `*Order Items:*`);
  order.items.forEach((item, idx) => {
    const lineTotal = item.price * item.quantity;
    lines.push(
      `${idx + 1}. ${item.name} (${item.weight}) × ${item.quantity} — ${sym}${lineTotal.toFixed(0)}`
    );
  });

  lines.push('', `*Price Summary:*`);
  lines.push(`• *Order Total: ${sym}${order.total.toFixed(2)}*`);
  lines.push(`• Delivery (${SHOP_CONFIG.deliveryArea}): To be confirmed at final payment`);
  lines.push('', `Please confirm availability, delivery charges, and dispatch schedule. Thank you!`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildBulkEnquiryUrl(productName?: string): string {
  const lines = [
    `Hello ${SHOP_CONFIG.brandName}!`,
    productName
      ? `I would like to enquire about *Bulk / Festive Gift Pack pricing* for *${productName}*.`
      : `I would like to enquire about *Bulk / Wholesale / Event Order pricing* for Zovara Foods homemade pickles, sweets, podis & snacks.`,
    `Please share availability, lead time, and wholesale rates. Thank you!`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildSingleProductEnquiryUrl(productName: string, weight?: string, price?: number): string {
  const lines = [
    `Hello ${SHOP_CONFIG.brandName}! I would like to order / enquire about:`,
    `• Product: ${productName}`,
    weight ? `• Pack Size: ${weight}` : null,
    price && price > 0 ? `• Listed Price: ${SHOP_CONFIG.currencySymbol}${price}` : null,
    '',
    `Please confirm availability and delivery timeline. Thank you!`,
  ].filter((l): l is string => l !== null);
  return buildWhatsAppUrl(lines.join('\n'));
}
