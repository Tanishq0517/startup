import React from 'react'
import './SocialFeed.css'

const storyCircles = [
  { id: 1, outlined: true },
  { id: 2, outlined: true },
  { id: 3, filled: true },
  { id: 4, filled: true },
  { id: 5, filled: true },
  { id: 6, filled: true },
]

const tabs = ['Trending', 'Near You', 'National', 'Sports', 'Tollywood']

const sections = [
  {
    id: 'latest-1',
    title: 'Latest news',
    bg: '#f89da6',
    cards: [
      {
        id: 'ln1',
        image:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        title: 'moving faster than ever, yet the things that matter most still',
      },
      {
        id: 'ln2',
        image:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        title: 'moving faster than ever, yet the things that matter most still',
      },
    ],
  },
  {
    id: 'sports',
    title: 'Sports',
    bg: '#f8b78f',
    cards: [
      {
        id: 'sp1',
        image:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        title: 'moving faster than ever. yet the things that matter most still',
      },
      {
        id: 'sp2',
        image:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        title: 'moving faster than ever, yet the things that matter most still',
      },
    ],
  },
]

const SocialFeed = () => {
  return (
    <div className="social-feed">
      {/* Status bar */}
      <div className="sf-status-bar">
        <span className="sf-time">9:41</span>
        <div className="sf-status-icons">
          <div className="sf-signal">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="sf-wifi">
            <svg viewBox="0 0 16 12">
              <path d="M8 0C4.5 0 1.5 1.5 0 4L8 12L16 4C14.5 1.5 11.5 0 8 0Z" />
            </svg>
          </div>
          <div className="sf-battery">
            <div className="sf-battery-body">
              <div className="sf-battery-level" />
            </div>
            <div className="sf-battery-tip" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="sf-header">
        <div className="sf-brand">Social Tribe.</div>
        <div className="sf-actions">
          <button className="sf-icon-btn">+</button>
          <button className="sf-icon-btn sf-record">
            <span />
          </button>
          <div className="sf-avatar">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
              alt="profile"
            />
          </div>
        </div>
      </div>

      {/* Story circles */}
      <div className="sf-stories">
        {storyCircles.map((item) => (
          <div
            key={item.id}
            className={`sf-story ${item.outlined ? 'outlined' : ''} ${
              item.filled ? 'filled' : ''
            }`}
          />
        ))}
      </div>

      {/* Tabs */}
      <div className="sf-tabs">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            className={`sf-tab ${idx === 0 ? 'active' : ''}`}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Hero card */}
      <div
        className="sf-hero-card"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1517840545248-1e6b3c4d6cdf?auto=format&fit=crop&w=1200&q=80)',
        }}
      >
        <div className="sf-card-content">
          <h1>
            moving faster than ever, yet the things that matter most still
          </h1>
          <div className="sf-card-meta">
            <div className="sf-meta-user">
              <span className="sf-meta-dot" />
              <div>
                <span className="sf-meta-name">Lily</span>
                <span className="sf-meta-role">Projects</span>
              </div>
            </div>
            <div className="sf-meta-stats">
              <span>90 likes</span>
              <span>32 comments</span>
              <span>3min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      {sections.map((section) => (
        <section
          key={section.id}
          className="sf-section"
          style={{ backgroundColor: section.bg }}
        >
          <div className="sf-section-inner">
            <h2>{section.title}</h2>
            <div className="sf-section-cards">
              {section.cards.map((card) => (
                <div
                  key={card.id}
                  className="sf-small-card"
                  style={{ backgroundImage: `url(${card.image})` }}
                >
                  <div className="sf-small-overlay">
                    <p>{card.title}</p>
                    <div className="sf-meta-stats compact">
                      <span>90 likes</span>
                      <span>32 comments</span>
                      <span>3min read</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Floating bottom nav over section */}
          <div className="sf-bottom-nav">
            <button className="active" aria-label="Home">
              ⌂
            </button>
            <button aria-label="Search">🔍</button>
            <button aria-label="Bookmarks">📖</button>
            <button aria-label="Reels">📰</button>
            <button aria-label="Messages">✉️</button>
          </div>
        </section>
      ))}
    </div>
  )
}

export default SocialFeed
