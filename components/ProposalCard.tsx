'use client';

import { VenueProposal } from '@/lib/gemini';

interface ProposalRecord {
  id?: string;
  query: string;
  proposal: VenueProposal;
  created_at: string;
}

interface ProposalCardProps {
  record: ProposalRecord;
  isNew?: boolean;
  compact?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: (record: ProposalRecord) => void;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

const AMENITY_ICONS: Record<string, string> = {
  palace: '🏰', mahal: '🏰', royal: '👑', heritage: '🕌',
  temple: '🛕', cultural: '🎭', dance: '💃', music: '🎵',
  wifi: '📶', conference: '🖥️', spa: '🛁', pool: '🏊', gym: '💪',
  restaurant: '🍽️', bar: '🍸', parking: '🅿️', catering: '🍴',
  cuisine: '🍛', dining: '🍽️', chef: '👨‍🍳',
  hiking: '🥾', outdoor: '🌿', fireplace: '🔥', fire: '🔥',
  mountain: '⛰️', ocean: '🌊', lake: '🏞️', garden: '🌸',
  rooftop: '🏙️', terrace: '🌅', view: '🪟', helipad: '🚁',
  backwater: '🛶', boat: '🚤', beach: '🏖️', tropical: '🌴',
  courtyard: '🏛️', fort: '🏰', yoga: '🧘', ayurveda: '🌿',
  safari: '🐅', wildlife: '🦚', peacock: '🦚',
};

function getAmenityIcon(amenity: string): string {
  const lower = amenity.toLowerCase();
  for (const [key, icon] of Object.entries(AMENITY_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return '✦';
}

export default function ProposalCard({
  record,
  isNew = false,
  compact = false,
  isWishlisted = false,
  onToggleWishlist,
}: ProposalCardProps) {
  const { proposal, query, created_at } = record;

  const wishlistBtn = onToggleWishlist ? (
    <button
      className={`wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onToggleWishlist(record);
      }}
      title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <span className="wishlist-heart">{isWishlisted ? '❤️' : '🤍'}</span>
      <span className="wishlist-label">{isWishlisted ? 'Saved' : 'Save'}</span>
    </button>
  ) : null;

  if (compact) {
    return (
      <div className={`history-card ${isNew ? 'fade-in' : ''} ${isWishlisted ? 'wishlisted-card' : ''}`}>
        {/* Card Header */}
        <div className="history-header">
          <div className="history-header-left">
            <div className="history-icon">🏰</div>
            <div>
              <div className="history-venue">{proposal.venueName}</div>
              <div className="history-location">📍 {proposal.location}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            {wishlistBtn}
            <div className="history-cost-badge">{proposal.estimatedCost}</div>
          </div>
        </div>

        {/* Card Body — Tags */}
        <div className="history-body">
          <div className="history-tags">
            {proposal.region && <span className="tag tag-region">🗺️ {proposal.region}</span>}
            <span className="tag tag-event">🎯 {proposal.eventType}</span>
            <span className="tag tag-capacity">👥 {proposal.capacity}</span>
            <span className="tag tag-duration">📅 {proposal.duration}</span>
          </div>
          {proposal.whyItFits && (
            <p className="history-summary">{proposal.whyItFits.slice(0, 120)}...</p>
          )}
        </div>

        {/* Card Footer */}
        <div className="history-footer">
          <div className="history-query">💬 &quot;{query}&quot;</div>
          <div className="history-date">
            {proposal.bestSeason && <span className="history-season">🌤 {proposal.bestSeason}</span>}
            <span>{formatDate(created_at)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`proposal-card ${isNew ? 'slide-up' : ''} ${isWishlisted ? 'wishlisted-card' : ''}`}>
      {/* Header */}
      <div className="card-header">
        <div className="card-header-top">
          <div>
            <div className="venue-name">{proposal.venueName}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {wishlistBtn}
            <div className="cost-badge">💰 {proposal.estimatedCost}</div>
          </div>
        </div>
        <div className="card-tags">
          <span className="tag tag-location">📍 {proposal.location}</span>
          {proposal.region && <span className="tag tag-region">🗺️ {proposal.region}</span>}
          <span className="tag tag-event">🎯 {proposal.eventType}</span>
          <span className="tag tag-capacity">👥 {proposal.capacity}</span>
          <span className="tag tag-duration">📅 {proposal.duration}</span>
        </div>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="why-fits-label">
          <span>✦</span>
          Why this venue fits
        </div>
        <p className="why-fits-text">{proposal.whyItFits}</p>

        {proposal.amenities && proposal.amenities.length > 0 && (
          <>
            <div className="amenities-label">Included Amenities</div>
            <div className="amenities-grid">
              {proposal.amenities.map((amenity, i) => (
                <span key={i} className="amenity-chip">
                  {getAmenityIcon(amenity)} {amenity}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="card-query">
          <span>💬</span>
          <span className="card-query-text">&quot;{query}&quot;</span>
        </div>
        {proposal.bestSeason && (
          <span className="season-chip">🌤 {proposal.bestSeason}</span>
        )}
        <span className="card-timestamp">{formatDate(created_at)} · {formatTime(created_at)}</span>
      </div>
    </div>
  );
}
