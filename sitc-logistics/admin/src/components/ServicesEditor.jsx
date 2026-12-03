import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, Loader2, Truck } from 'lucide-react';
import ImageUploader from './ImageUploader';

const ICON_OPTIONS = ['Truck', 'Warehouse', 'Layers', 'ShieldCheck', 'Package', 'Gauge'];

export default function ServicesEditor({ initialData, onSave, isSaving }) {
  const [data, setData] = useState(
    initialData || {
      kicker: 'OUR SERVICES',
      title: 'Complete Logistics Solutions for Your Business',
      subtitle: '',
      backgroundImage:
        'https://res.cloudinary.com/jfikn4yf/image/upload/v1795418239/srtc_logistics/xktwnslisrdiqjzokwak.jpg',
      footerTagline: 'MOVING BUSINESS FORWARD SINCE 2003',
      serviceCards: [],
    }
  );

  useEffect(() => {
    if (initialData) setData(initialData);
  }, [initialData]);

  const handleFieldChange = (field, value) => {
    setData({ ...data, [field]: value });
  };

  const handleCardChange = (index, field, value) => {
    const newCards = [...data.serviceCards];
    newCards[index] = { ...newCards[index], [field]: value };
    setData({ ...data, serviceCards: newCards });
  };

  const handleSpecsChange = (index, specStr) => {
    const specsArray = specStr.split(',').map((s) => s.trim()).filter(Boolean);
    const newCards = [...data.serviceCards];
    newCards[index] = { ...newCards[index], specs: specsArray };
    setData({ ...data, serviceCards: newCards });
  };

  const addCard = () => {
    const nextNum = String((data.serviceCards?.length || 0) + 1).padStart(2, '0');
    const newCard = {
      id: `service-${Date.now()}`,
      category: `SERVICE ${nextNum}`,
      title: 'New Logistics Service',
      description: 'Dedicated transportation and supply chain solutions engineered for enterprise clients.',
      badge: `SERVICE ${nextNum}`,
      icon: 'Truck',
      image: '/images/services/service-truck-1.jpg',
      specs: ['Dedicated Fleet', 'Reliable Delivery'],
      ctaText: 'Explore Service',
      ctaLink: '/services',
    };
    setData({ ...data, serviceCards: [...data.serviceCards, newCard] });
  };

  const removeCard = (index) => {
    if (confirm('Delete this service card?')) {
      const newCards = data.serviceCards.filter((_, i) => i !== index);
      setData({ ...data, serviceCards: newCards });
    }
  };

  return (
    <div className="card-box animate-fade-in">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '20px',
          marginBottom: '26px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--navy-primary)' }}>
            Homepage 5-Service Coverflow Showcase
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Configure the dark panoramic backdrop, headings, and the 5 core service cards displayed in the auto-rotating homepage carousel.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button type="button" onClick={addCard} className="btn-secondary">
            <Plus size={16} color="var(--gold-primary)" />
            <span>Add Service Card</span>
          </button>
          <button
            type="button"
            onClick={() => onSave('services', data)}
            disabled={isSaving}
            className="btn-gold"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            <span>Save Services</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '18px', marginBottom: '18px' }}>
        <div>
          <label className="input-label">Kicker Badge</label>
          <input
            type="text"
            value={data.kicker || ''}
            onChange={(e) => handleFieldChange('kicker', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="input-label">Section Main Title</label>
          <input
            type="text"
            value={data.title || ''}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label className="input-label">Subtitle Description</label>
        <textarea
          rows={2}
          value={data.subtitle || ''}
          onChange={(e) => handleFieldChange('subtitle', e.target.value)}
          className="input-field"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '18px', marginBottom: '26px', alignItems: 'end' }}>
        <div>
          <ImageUploader
            label="Section Panoramic Dark Backdrop Image"
            value={
              data.backgroundImage ||
              'https://res.cloudinary.com/jfikn4yf/image/upload/v1795418239/srtc_logistics/xktwnslisrdiqjzokwak.jpg'
            }
            onChange={(val) => handleFieldChange('backgroundImage', val)}
          />
        </div>
        <div>
          <label className="input-label">Bottom-Right Footer Tagline</label>
          <input
            type="text"
            value={data.footerTagline || ''}
            onChange={(e) => handleFieldChange('footerTagline', e.target.value)}
            className="input-field"
            placeholder="MOVING BUSINESS FORWARD SINCE 2003"
          />
        </div>
      </div>

      {/* Cards List */}
      <div>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '18px' }}>
          Service & Container Cards ({data.serviceCards?.length || 0})
        </h3>

        {data.serviceCards.map((card, cIndex) => (
          <div
            key={cIndex}
            style={{
              background: '#ffffff',
              border: '1.5px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '22px',
              marginBottom: '18px',
              boxShadow: '0 2px 8px rgba(11, 47, 74, 0.04)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px dashed var(--border-subtle)',
                paddingBottom: '12px',
                marginBottom: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    background: card.badge?.startsWith('SRTC') ? 'rgba(7, 85, 122, 0.1)' : 'rgba(232, 185, 79, 0.15)',
                    color: card.badge?.startsWith('SRTC') ? 'var(--navy-light)' : 'var(--navy-primary)',
                    border: `1px solid ${card.badge?.startsWith('SRTC') ? 'rgba(7, 85, 122, 0.25)' : 'var(--gold-border)'}`,
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {card.badge || `CARD 0${cIndex + 1}`}
                </span>
                <strong style={{ fontSize: '1rem', color: 'var(--navy-primary)' }}>{card.title}</strong>
              </div>
              <button
                type="button"
                onClick={() => removeCard(cIndex)}
                className="btn-danger"
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px', marginBottom: '14px' }}>
              <div>
                <label className="input-label">Service Title</label>
                <input
                  type="text"
                  value={card.title || ''}
                  onChange={(e) => handleCardChange(cIndex, 'title', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="input-label">Step Tag (e.g. SERVICE 01)</label>
                <input
                  type="text"
                  value={card.badge || ''}
                  onChange={(e) => handleCardChange(cIndex, 'badge', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="input-label">Card Icon</label>
                <select
                  value={card.icon || 'Truck'}
                  onChange={(e) => handleCardChange(cIndex, 'icon', e.target.value)}
                  className="input-field"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label className="input-label">Card Description</label>
              <textarea
                rows={2}
                value={card.description || ''}
                onChange={(e) => handleCardChange(cIndex, 'description', e.target.value)}
                className="input-field"
              />
            </div>

            {/* Carousel Top Card Photograph */}
            <div style={{ marginBottom: '14px' }}>
              <ImageUploader
                label="Card Photograph (Top Coverflow Image)"
                value={card.image}
                onChange={(val) => handleCardChange(cIndex, 'image', val)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '14px' }}>
              <div>
                <label className="input-label">Specs / Client Tags (comma-separated)</label>
                <input
                  type="text"
                  value={(card.specs || []).join(', ')}
                  onChange={(e) => handleSpecsChange(cIndex, e.target.value)}
                  className="input-field"
                  placeholder="e.g. Multi-Axle Trailers, Zero Transshipment"
                />
              </div>
              <div>
                <label className="input-label">CTA Text</label>
                <input
                  type="text"
                  value={card.ctaText || 'Explore System Spec'}
                  onChange={(e) => handleCardChange(cIndex, 'ctaText', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="input-label">CTA Link</label>
                <input
                  type="text"
                  value={card.ctaLink || '/services'}
                  onChange={(e) => handleCardChange(cIndex, 'ctaLink', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
