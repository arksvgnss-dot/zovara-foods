import React, { useState, useRef, useEffect } from 'react';
import { FilterOutlined, DownOutlined, CheckOutlined } from '@ant-design/icons';
import { FLAVOUR_PROFILES, PRODUCTS } from '../../data/products';

interface FlavourFilterDropdownProps {
  selectedFlavours: string[];
  onChange: (nextValues: string[]) => void;
}

export const FlavourFilterDropdown: React.FC<FlavourFilterDropdownProps> = ({
  selectedFlavours,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isAll = selectedFlavours.length === 0;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handleToggleOption = (value: string) => {
    if (value === 'all') {
      onChange([]);
      return;
    }

    const exists = selectedFlavours.includes(value);
    if (exists) {
      const next = selectedFlavours.filter((item) => item !== value);
      onChange(next); // empty automatically reverts to "All"
    } else {
      onChange([...selectedFlavours, value]);
    }
  };

  const getCount = (flv: string) =>
    PRODUCTS.filter((p) => p.flavourProfiles.includes(flv as (typeof FLAVOUR_PROFILES)[number]))
      .length;

  const totalProducts = PRODUCTS.length;

  const triggerText = isAll
    ? 'All Tastes'
    : selectedFlavours.length === 1
    ? selectedFlavours[0]
    : `${selectedFlavours.length} Selected`;

  return (
    <div ref={containerRef} className="flavour-dropdown-root">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flavour-dropdown-trigger ${!isAll ? 'has-selection' : ''} ${open ? 'open' : ''}`}
      >
        <FilterOutlined style={{ color: 'var(--gold-color)', fontSize: 13 }} />
        <span className="flavour-trigger-label">
          <span style={{ opacity: 0.72, fontWeight: 500, marginRight: 4 }}>Taste:</span>
          <span>{triggerText}</span>
        </span>
        {!isAll && selectedFlavours.length > 1 && (
          <span className="flavour-count-badge">{selectedFlavours.length}</span>
        )}
        <DownOutlined
          style={{
            fontSize: 10,
            opacity: 0.7,
            marginLeft: 2,
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {open && (
        <div className="flavour-dropdown-panel" role="listbox" aria-multiselectable="true">
          <div className="flavour-dropdown-header">
            <span>Filter by Taste</span>
            {!isAll && (
              <button
                type="button"
                className="flavour-reset-btn"
                onClick={() => onChange([])}
              >
                Reset
              </button>
            )}
          </div>

          {/* All option (default checked) */}
          <button
            type="button"
            role="option"
            aria-selected={isAll}
            onClick={() => handleToggleOption('all')}
            className={`flavour-option-row ${isAll ? 'selected' : ''}`}
          >
            <span className={`flavour-check ${isAll ? 'checked' : ''}`}>
              {isAll && <CheckOutlined style={{ fontSize: 10 }} />}
            </span>
            <span className="flavour-option-text">All Tastes</span>
            <span className="flavour-option-count">{totalProducts}</span>
          </button>

          <div className="flavour-dropdown-divider" />

          {FLAVOUR_PROFILES.map((flv) => {
            const checked = selectedFlavours.includes(flv);
            return (
              <button
                key={flv}
                type="button"
                role="option"
                aria-selected={checked}
                onClick={() => handleToggleOption(flv)}
                className={`flavour-option-row ${checked ? 'selected' : ''}`}
              >
                <span className={`flavour-check ${checked ? 'checked' : ''}`}>
                  {checked && <CheckOutlined style={{ fontSize: 10 }} />}
                </span>
                <span className="flavour-option-text">{flv}</span>
                <span className="flavour-option-count">{getCount(flv)}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FlavourFilterDropdown;
