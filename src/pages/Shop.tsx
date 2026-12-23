import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Select } from 'antd';
import {
  SearchOutlined,
  CloseOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  HeartOutlined,
  HeartFilled,
  LeftOutlined,
  RightOutlined,
  WhatsAppOutlined,
  ClockCircleOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  FLAVOUR_PROFILES,
  type ProductCategory,
} from '../data/products';
import { ProductCard } from '../components/shop/ProductCard';
import { FlavourFilterDropdown } from '../components/shop/FlavourFilterDropdown';
import { ScrollReveal } from '../components/ScrollReveal';
import { SEOHead, SITE_URL } from '../components/SEOHead';
import { useWishlist } from '../context/WishlistContext';
import { SHOP_CONFIG, buildBulkEnquiryUrl } from '../config/shopConfig';

const PAGE_SIZE = SHOP_CONFIG.pageSize;

function getPageList(current: number, total: number): (number | 'left-dots' | 'right-dots')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, 'right-dots', total];
  if (current >= total - 3) return [1, 'left-dots', total - 4, total - 3, total - 2, total - 1, total];
  return [1, 'left-dots', current - 1, current, current + 1, 'right-dots', total];
}

function getMinPrice(p: (typeof PRODUCTS)[number]): number {
  const priced = p.variants.filter((v) => !v.isCallForPrice && v.price > 0);
  return priced.length ? Math.min(...priced.map((v) => v.price)) : 0;
}

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist } = useWishlist();

  const parseFlavoursParam = (params: URLSearchParams): string[] => {
    const raw = params.get('flavours') || params.get('flavour') || '';
    if (!raw || raw === 'all') return [];
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => (FLAVOUR_PROFILES as string[]).includes(s));
  };

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState<string>(searchParams.get('category') || 'all');
  const [selectedFlavours, setSelectedFlavours] = useState<string[]>(() =>
    parseFlavoursParam(searchParams)
  );
  const [sort, setSort] = useState<string>('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState<number>(1);
  const [showWishlistOnly, setShowWishlistOnly] = useState(
    searchParams.get('wishlist') === 'true'
  );

  // Keep local state in sync when URL query changes (e.g., navigation links)
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || 'all');
    setSelectedFlavours(parseFlavoursParam(searchParams));
    setShowWishlistOnly(searchParams.get('wishlist') === 'true');
    setPage(1);
  }, [searchParams]);

  // If wishlist view becomes empty, return smoothly to All Products
  useEffect(() => {
    if (showWishlistOnly && wishlist.length === 0) {
      setShowWishlistOnly(false);
      const next = new URLSearchParams(searchParams);
      next.delete('wishlist');
      setSearchParams(next, { replace: true });
    }
  }, [showWishlistOnly, wishlist.length, searchParams, setSearchParams]);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (!v || v === 'all') next.delete(k);
      else next.set(k, v);
    });
    setSearchParams(next, { replace: true });
    setPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setShowWishlistOnly(false);
    const updates: Record<string, string | null> = {
      category: cat === 'all' ? null : cat,
      wishlist: null,
    };
    updateParams(updates);
  };

  const handleFlavoursChange = (nextValues: string[]) => {
    const prevHadAll = selectedFlavours.length === 0;
    const nextHasAll = nextValues.includes('all');
    const specificValues = nextValues.filter((v) => v !== 'all');

    let finalFlavours: string[] = [];

    if (nextValues.length === 0) {
      // Unselecting everything reverts to All
      finalFlavours = [];
    } else if (nextHasAll && !prevHadAll) {
      // User explicitly clicked "All" while specific flavours were chosen
      finalFlavours = [];
    } else if (prevHadAll && specificValues.length > 0) {
      // User picked a specific flavour while "All" was selected -> drop "All"
      finalFlavours = specificValues;
    } else {
      finalFlavours = specificValues;
    }

    setSelectedFlavours(finalFlavours);
    setShowWishlistOnly(false);
    updateParams({
      flavours: finalFlavours.length > 0 ? finalFlavours.join(',') : null,
      flavour: null,
      wishlist: null,
    });
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategory('all');
    setSelectedFlavours([]);
    setSort('default');
    setShowWishlistOnly(false);
    setPage(1);
    setSearchParams({}, { replace: true });
  };

  const effectiveWishlistOnly = showWishlistOnly && wishlist.length > 0;

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (effectiveWishlistOnly && !wishlist.includes(p.id)) return false;
      if (category !== 'all' && p.category !== (category as ProductCategory)) return false;
      if (
        selectedFlavours.length > 0 &&
        !p.flavourProfiles.some((f) => selectedFlavours.includes(f))
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          p.name,
          p.category,
          p.description,
          ...p.flavourProfiles,
          ...(p.ingredients || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => getMinPrice(a) - getMinPrice(b));
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => getMinPrice(b) - getMinPrice(a));
    } else if (sort === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'popular') {
      list = [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    return list;
  }, [search, category, selectedFlavours, sort, effectiveWishlistOnly, wishlist]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = effectiveWishlistOnly
    ? filteredProducts
    : filteredProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const showFlavourFilter = !effectiveWishlistOnly;

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: PRODUCTS.length };
    PRODUCT_CATEGORIES.forEach((c) => {
      map[c] = PRODUCTS.filter((p) => p.category === c).length;
    });
    return map;
  }, []);

  const shopStructuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Zovara Foods Store – Homemade Pickles, Podis, Sweets & Healthy Mixes',
      url: `${SITE_URL}/shop`,
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((p, index) => {
        const priced = p.variants.filter((v) => !v.isCallForPrice && v.price > 0);
        const lowPrice = priced.length ? Math.min(...priced.map((v) => v.price)) : 0;
        return {
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/shop/${p.id}`,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.description,
            image: `${SITE_URL}${p.image}`,
            category: p.category,
            brand: { '@type': 'Brand', name: 'Zovara Foods' },
            ...(lowPrice > 0
              ? {
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'INR',
                    price: lowPrice,
                    availability: 'https://schema.org/InStock',
                    url: `${SITE_URL}/shop/${p.id}`,
                  },
                }
              : {}),
          },
        };
      }),
    }),
    []
  );

  return (
    <div style={{ paddingBottom: 90, minHeight: '100vh' }}>
      <SEOHead
        title="Shop Homemade Pickles, Podis, Sweets & Healthy Mixes"
        description="Browse 100+ handcrafted homemade products from Zovara Foods — veg & non-veg pickles, karam podis, traditional ghee sweets, crunchy snacks, pure spices, and sprouted millet premixes."
        keywords="Zovara Foods shop, buy homemade pickles, non-veg pickles, karam podi, traditional sweets, millet mixes, savory snacks, pure spices"
        canonical="/shop"
        structuredData={shopStructuredData}
      />
      {/* Hero Banner */}
      <section className="shop-hero-banner">
        <div className="shop-wrapper" style={{ position: 'relative', zIndex: 1 }}>
          <span className="shop-eyebrow">
            <ClockCircleOutlined /> Small-Batch Kitchen • Freshly Packed
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(28px, 4.5vw, 48px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#fdf7ec',
              margin: '0 0 10px',
              lineHeight: 1.15,
            }}
          >
            {effectiveWishlistOnly
              ? 'Your Saved Favourites'
              : category === 'all'
              ? 'Zovara Foods Store'
              : category}
          </h1>
          <p
            style={{
              fontSize: 'clamp(14px, 1.5vw, 16px)',
              color: 'rgba(253, 247, 236, 0.88)',
              maxWidth: 660,
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            {effectiveWishlistOnly
              ? `${wishlist.length} saved item${wishlist.length === 1 ? '' : 's'} ready for your next order.`
              : 'Explore authentic veg & non-veg pickles, stone-ground podis, ghee sweets, crispy snacks, pure spices & nourishing millet mixes — choose your pack size and order easily via WhatsApp.'}
          </p>
        </div>
      </section>

      {/* Sticky Glass Filter & Control Bar */}
      <div className="shop-sticky-bar">
        <div className="shop-wrapper">
          {/* Top Row: Search + Sort + View Toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div className="shop-search-box">
              <SearchOutlined style={{ color: 'var(--gold-color)', fontSize: 15 }} />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearch(val);
                  setPage(1);
                }}
                placeholder="Search pickles, podis, sweets, snacks..."
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-tertiary)',
                    padding: 0,
                    display: 'flex',
                  }}
                >
                  <CloseOutlined style={{ fontSize: 12 }} />
                </button>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {showFlavourFilter && (
                <FlavourFilterDropdown
                  selectedFlavours={selectedFlavours}
                  onChange={handleFlavoursChange}
                />
              )}

              <Select
                value={sort}
                onChange={(val) => {
                  setSort(val);
                  setPage(1);
                }}
                className="shop-pill-select"
                popupMatchSelectWidth={false}
                style={{ minWidth: 165 }}
                options={[
                  { value: 'default', label: 'Sort: Featured' },
                  { value: 'popular', label: 'Sort: Popular' },
                  { value: 'price-asc', label: 'Price: Low to High' },
                  { value: 'price-desc', label: 'Price: High to Low' },
                  { value: 'name-asc', label: 'Name: A to Z' },
                ]}
              />

              <div
                className="shop-view-toggle"
                style={{
                  display: 'inline-flex',
                  background: 'var(--shop-surface-muted)',
                  border: '1px solid var(--shop-divider)',
                  padding: 3,
                  borderRadius: 9999,
                }}
              >
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Grid view"
                  style={{
                    padding: '6px 10px',
                    borderRadius: 9999,
                    border: 'none',
                    background: view === 'grid' ? 'var(--shop-pill-bg)' : 'transparent',
                    color: view === 'grid' ? 'var(--shop-pill-active-text)' : 'var(--text-tertiary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    boxShadow: view === 'grid' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                  }}
                >
                  <AppstoreOutlined />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="List view"
                  style={{
                    padding: '6px 10px',
                    borderRadius: 9999,
                    border: 'none',
                    background: view === 'list' ? 'var(--shop-pill-bg)' : 'transparent',
                    color: view === 'list' ? 'var(--shop-pill-active-text)' : 'var(--text-tertiary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    boxShadow: view === 'list' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                  }}
                >
                  <UnorderedListOutlined />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Category Select */}
          <div className="category-mobile-select" style={{ marginTop: 10 }}>
            <Select
              value={effectiveWishlistOnly ? 'wishlist' : category}
              className="shop-pill-select"
              onChange={(val) => {
                if (val === 'wishlist') {
                  setShowWishlistOnly(true);
                  updateParams({ wishlist: 'true' });
                } else {
                  handleCategoryChange(val);
                }
              }}
              style={{ width: '100%' }}
              options={[
                { value: 'all', label: `All Products (${categoryCounts.all})` },
                ...PRODUCT_CATEGORIES.map((c) => ({
                  value: c,
                  label: `${c} (${categoryCounts[c]})`,
                })),
                ...(wishlist.length > 0
                  ? [{ value: 'wishlist', label: `Saved Wishlist (${wishlist.length})` }]
                  : []),
              ]}
            />
          </div>

          {/* Desktop Category Chips */}
          <div
            className="category-desktop-chips"
            style={{ gap: 8, marginTop: 12, flexWrap: 'wrap', alignItems: 'center' }}
          >
            <button
              type="button"
              className={`shop-chip ${category === 'all' && !effectiveWishlistOnly ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All Products ({categoryCounts.all})
            </button>
            {PRODUCT_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`shop-chip ${category === c && !effectiveWishlistOnly ? 'active' : ''}`}
                onClick={() => handleCategoryChange(c)}
              >
                {c} ({categoryCounts[c]})
              </button>
            ))}
            {(wishlist.length > 0 || effectiveWishlistOnly) && (
              <button
                type="button"
                className={`shop-chip ${effectiveWishlistOnly ? 'active' : ''}`}
                onClick={() => {
                  const next = !showWishlistOnly;
                  setShowWishlistOnly(next);
                  updateParams({ wishlist: next ? 'true' : null });
                }}
              >
                {effectiveWishlistOnly ? (
                  <HeartFilled style={{ color: '#d43f5e' }} />
                ) : (
                  <HeartOutlined />
                )}
                Wishlist ({wishlist.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="shop-wrapper">
        {/* Active Filters Bar */}
        {(category !== 'all' || selectedFlavours.length > 0 || search || effectiveWishlistOnly) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 20,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: 12.5, color: 'var(--text-tertiary)', fontWeight: 600 }}>
              Active filters:
            </span>
            {category !== 'all' && (
              <span className="shop-chip shop-chip-sm active">
                {category}
                <button
                  type="button"
                  className="shop-chip-close-btn"
                  aria-label={`Remove category filter ${category}`}
                  onClick={() => handleCategoryChange('all')}
                >
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              </span>
            )}
            {selectedFlavours.map((flv) => (
              <span key={flv} className="shop-chip shop-chip-sm active">
                Flavour: {flv}
                <button
                  type="button"
                  className="shop-chip-close-btn"
                  aria-label={`Remove flavour filter ${flv}`}
                  onClick={() =>
                    handleFlavoursChange(selectedFlavours.filter((item) => item !== flv))
                  }
                >
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              </span>
            ))}
            {search && (
              <span className="shop-chip shop-chip-sm active">
                &ldquo;{search}&rdquo;
                <button
                  type="button"
                  className="shop-chip-close-btn"
                  aria-label="Clear keyword filter"
                  onClick={() => setSearch('')}
                >
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              </span>
            )}
            {effectiveWishlistOnly && (
              <span className="shop-chip shop-chip-sm active">
                Saved Wishlist
                <button
                  type="button"
                  className="shop-chip-close-btn"
                  aria-label="Remove wishlist filter"
                  onClick={() => {
                    setShowWishlistOnly(false);
                    updateParams({ wishlist: null });
                  }}
                >
                  <CloseOutlined style={{ fontSize: 10 }} />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={handleClearFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--gold-color)',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
                textDecoration: 'underline',
                fontFamily: 'inherit',
              }}
            >
              Clear all
            </button>
            <span
              style={{
                marginLeft: 'auto',
                fontSize: 12.5,
                color: 'var(--text-tertiary)',
                fontWeight: 500,
              }}
            >
              Showing {filteredProducts.length} item{filteredProducts.length === 1 ? '' : 's'}
            </span>
          </div>
        )}

        {/* Product Grid / List or Empty State */}
        {paginatedProducts.length === 0 ? (
          <div
            className="glass-panel"
            style={{
              textAlign: 'center',
              padding: '72px 24px',
              maxWidth: 520,
              margin: '0 auto',
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'var(--shop-pill-active-bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--shop-pill-active-text)',
                fontSize: 28,
                margin: '0 auto 18px',
              }}
            >
              <ShoppingOutlined />
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
              No products matched your filters
            </h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: 14,
                marginBottom: 22,
                lineHeight: 1.6,
              }}
            >
              Try searching for &ldquo;Gongura&rdquo;, &ldquo;Laddu&rdquo;, or &ldquo;Podi&rdquo;, or clear filters to explore all {PRODUCTS.length} items.
            </p>
            <button type="button" onClick={handleClearFilters} className="shop-btn-primary">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={view === 'grid' ? 'shop-grid' : 'shop-list'}>
            {paginatedProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delay={(idx % 4) * 0.05} y={20} style={{ height: '100%' }}>
                <ProductCard product={product} view={view} />
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!effectiveWishlistOnly && filteredProducts.length > PAGE_SIZE && (
          <div className="shop-pagination-container">
            <div className="shop-pagination-row">
              <button
                type="button"
                className="shop-page-btn"
                disabled={safePage <= 1}
                aria-label="Previous page"
                onClick={() => {
                  setPage(Math.max(1, safePage - 1));
                  window.scrollTo({ top: 240, behavior: 'smooth' });
                }}
              >
                <LeftOutlined style={{ fontSize: 12 }} />
              </button>

              {getPageList(safePage, totalPages).map((item) => {
                if (item === 'left-dots' || item === 'right-dots') {
                  return (
                    <button
                      key={item}
                      type="button"
                      className="shop-page-btn"
                      onClick={() => {
                        setPage(
                          item === 'left-dots'
                            ? Math.max(1, safePage - 3)
                            : Math.min(totalPages, safePage + 3)
                        );
                        window.scrollTo({ top: 240, behavior: 'smooth' });
                      }}
                    >
                      •••
                    </button>
                  );
                }
                const isActive = item === safePage;
                return (
                  <button
                    key={item}
                    type="button"
                    className={`shop-page-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setPage(item);
                      window.scrollTo({ top: 240, behavior: 'smooth' });
                    }}
                  >
                    {item}
                  </button>
                );
              })}

              <button
                type="button"
                className="shop-page-btn"
                disabled={safePage >= totalPages}
                aria-label="Next page"
                onClick={() => {
                  setPage(Math.min(totalPages, safePage + 1));
                  window.scrollTo({ top: 240, behavior: 'smooth' });
                }}
              >
                <RightOutlined style={{ fontSize: 12 }} />
              </button>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Page <strong style={{ color: 'var(--text-primary)' }}>{safePage}</strong> of{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{totalPages}</strong> •{' '}
              {filteredProducts.length} items
            </div>
          </div>
        )}

        {/* Bulk / Horeca Supply Banner */}
        <ScrollReveal y={26}>
          <section
            className="glass-panel"
            style={{
              marginTop: 54,
              padding: '32px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              flexWrap: 'wrap',
              background: 'var(--shop-banner-bg)',
              border: '1px solid rgba(212, 175, 55, 0.35)',
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span className="shop-eyebrow" style={{ marginBottom: 10 }}>
                Festive Gifting • Weddings • Wholesale
              </span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(20px, 2.8vw, 28px)', fontWeight: 700, color: '#fdf7ec', margin: '0 0 8px' }}>
                Planning Bulk or Festive Gift Orders?
              </h2>
              <p style={{ fontSize: 14, color: 'rgba(253, 247, 236, 0.86)', margin: 0, lineHeight: 1.6 }}>
                We prepare custom bulk batches of homemade sweets, pickles, podis, and healthy snacks for weddings, corporate gifting, and family celebrations. Message us directly for special rates.
              </p>
            </div>
            <a
              href={buildBulkEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="shop-btn-whatsapp"
              style={{ padding: '12px 24px', fontSize: 14.5 }}
            >
              <WhatsAppOutlined style={{ fontSize: 18 }} /> Enquire Bulk on WhatsApp
            </a>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Shop;
