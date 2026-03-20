'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import ProposalCard from '@/components/ProposalCard';
import LoadingAnimation from '@/components/LoadingAnimation';
import { VenueProposal } from '@/lib/gemini';

interface ProposalRecord {
  id?: string;
  query: string;
  proposal: VenueProposal;
  created_at: string;
}

const EXAMPLE_QUERIES = [
  'Royal retreat in a Rajasthan mahal, 30 guests',
  'Team offsite in Kerala backwaters, ₹3L',
  'Product launch at a Mumbai 5-star hotel',
];

const PLACEHOLDER_EXAMPLES = [
  'e.g. "A royal dinner for 100 guests in a Rajasthan palace with traditional Rajasthani cuisine, budget ₹8L"',
  'e.g. "Leadership retreat for 20 people in a Himachal hill station resort, 3 days, budget ₹4L"',
  'e.g. "Team building weekend at a Goa beachfront property for 40 people with adventure activities"',
];

// Generate a unique key for a proposal record (used for wishlist)
function getRecordKey(record: ProposalRecord): string {
  return record.id || `${record.proposal.venueName}__${record.created_at}`;
}

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentProposal, setCurrentProposal] = useState<ProposalRecord | null>(null);
  const [history, setHistory] = useState<ProposalRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [wishlist, setWishlist] = useState<ProposalRecord[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);

  // Load wishlist from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('eventgenie_wishlist');
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch {
      // silently fail
    }
  }, []);

  // Save wishlist to localStorage whenever it changes
  const saveWishlist = useCallback((items: ProposalRecord[]) => {
    setWishlist(items);
    try {
      localStorage.setItem('eventgenie_wishlist', JSON.stringify(items));
    } catch {
      // silently fail
    }
  }, []);

  function isWishlisted(record: ProposalRecord): boolean {
    const key = getRecordKey(record);
    return wishlist.some((w) => getRecordKey(w) === key);
  }

  function toggleWishlist(record: ProposalRecord) {
    const key = getRecordKey(record);
    if (wishlist.some((w) => getRecordKey(w) === key)) {
      saveWishlist(wishlist.filter((w) => getRecordKey(w) !== key));
    } else {
      saveWishlist([record, ...wishlist]);
    }
  }

  // Rotate placeholder text
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDER_EXAMPLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Fetch history on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  async function fetchHistory() {
    setHistoryLoading(true);
    try {
      const res = await fetch('/api/proposals');
      const data = await res.json();
      if (data.success) {
        setHistory(data.data || []);
      }
    } catch {
      // silently fail — history is not critical
    } finally {
      setHistoryLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || loading) return;

    setError('');
    setLoading(true);
    setCurrentProposal(null);

    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Something went wrong. Please try again.');
        return;
      }

      const record: ProposalRecord = data.data;
      setCurrentProposal(record);
      setHistory((prev) => [record, ...prev.slice(0, 49)]);

      // Scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleHintClick(hint: string) {
    setQuery(hint);
  }

  return (
    <>
      {/* Background layers */}
      <div className="bg-mesh" />
      <div className="bg-grid" />
      <div className="bg-particles">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      <div className="app-wrapper">
        {/* Navbar */}
        <nav className="navbar">
          <div className="container">
            <div className="navbar-inner">
              <div className="logo">
                <div className="logo-icon">🏰</div>
                <span className="logo-text">EventGenie</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {wishlist.length > 0 && (
                  <a href="#wishlist" className="navbar-wishlist-btn">
                    ❤️ {wishlist.length}
                  </a>
                )}
                <span className="logo-badge">India&apos;s AI Concierge</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <div className="container">
          <div className="hero">
            <div className="hero-label">
              <span className="hero-label-dot" />
              India&apos;s Premier Event Intelligence
            </div>
            <h1 className="hero-title">
              <span className="hero-title-line1">Plan Your Dream Event at</span>
              <span className="hero-title-line2">India&apos;s Finest Venues</span>
            </h1>
            <p className="hero-subtitle">
              From royal Rajasthan mahals to serene Kerala backwaters — describe your event
              and get AI-curated venue proposals with ₹ cost estimates, in seconds.
            </p>

            {/* Search Form */}
            <form onSubmit={handleSubmit} className="search-form">
              <label className="search-label" htmlFor="event-query">
                🎯 Describe your event
              </label>
              <textarea
                id="event-query"
                className="search-textarea"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={PLACEHOLDER_EXAMPLES[placeholderIdx]}
                rows={3}
                disabled={loading}
              />
              <div className="search-footer">
                <div className="search-hints">
                  {EXAMPLE_QUERIES.map((hint, i) => (
                    <button
                      key={i}
                      type="button"
                      className="hint-chip"
                      onClick={() => handleHintClick(hint)}
                    >
                      {hint}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="search-btn"
                  id="generate-proposal-btn"
                  disabled={loading || query.trim().length < 5}
                >
                  <span className="btn-icon">{loading ? '⏳' : '✦'}</span>
                  {loading ? 'Planning...' : 'Plan My Event'}
                </button>
              </div>
            </form>
          </div>

          {/* Error */}
          {error && (
            <div className="error-banner">
              <span>⚠️</span>
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && <LoadingAnimation />}

          {/* Current Proposal */}
          {currentProposal && !loading && (
            <div ref={resultRef} className="section">
              <div className="section-header">
                <h2 className="section-title">
                  <span className="section-title-icon">🏰</span>
                  Your Venue Proposal
                </h2>
              </div>
              <ProposalCard
                record={currentProposal}
                isNew
                isWishlisted={isWishlisted(currentProposal)}
                onToggleWishlist={toggleWishlist}
              />
            </div>
          )}

          {/* Wishlist */}
          {wishlist.length > 0 && (
            <div className="section" id="wishlist">
              <div className="section-header">
                <h2 className="section-title">
                  <span className="section-title-icon">❤️</span>
                  My Wishlist
                </h2>
                <span className="section-count wishlist-count">
                  {wishlist.length} saved venue{wishlist.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="wishlist-grid">
                {wishlist.map((record, i) => (
                  <ProposalCard
                    key={getRecordKey(record) || i}
                    record={record}
                    compact
                    isWishlisted={true}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            </div>
          )}

          {/* History */}
          {(() => {
            const filteredHistory = history.filter(
              (r) => {
                if (!currentProposal) return true;
                if (r.id && currentProposal.id) return r.id !== currentProposal.id;
                return r !== currentProposal;
              }
            );
            return (
              <div className="section">
                <div className="section-header">
                  <h2 className="section-title">
                    <span className="section-title-icon">🕑</span>
                    Previous Searches
                  </h2>
                  {filteredHistory.length > 0 && (
                    <span className="section-count">{filteredHistory.length} proposal{filteredHistory.length !== 1 ? 's' : ''}</span>
                  )}
                </div>

                {historyLoading ? (
                  <div className="empty-state">
                    <div className="empty-icon">⏳</div>
                    <p className="empty-text">Loading history...</p>
                  </div>
                ) : filteredHistory.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">🏰</div>
                    <p className="empty-title">No previous proposals yet</p>
                    <p className="empty-text">
                      Your past event proposals will appear here. Start by describing your dream event above!
                    </p>
                  </div>
                ) : (
                  <div className="history-grid">
                    {filteredHistory.map((record, i) => (
                      <ProposalCard
                        key={record.id || i}
                        record={record}
                        compact
                        isWishlisted={isWishlisted(record)}
                        onToggleWishlist={toggleWishlist}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <p className="footer-text">
              Built with <span>♥</span> using{' '}
              <span>Next.js</span>,{' '}
              <span>Gemini AI</span>, and{' '}
              <span>Supabase</span>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
