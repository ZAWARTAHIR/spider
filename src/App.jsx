import { useState, useEffect, useRef } from 'react'
import costumeImg from './assets/spiderman-costume.png'
import detailImg from './assets/costume-detail.png'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const revealRefs = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY

      setScrolled(sy > 50)

      // Reveal animations
      revealRefs.current.forEach(el => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.85) el.classList.add('visible')
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const addRevealRef = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }

  return (
    <>


      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="nav">
        <div className="nav-logo">SPIDER-SUIT</div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#showcase">Details</a></li>
          <li><a href="#specs">Specs</a></li>
        </ul>
        <button className="nav-cta" id="nav-order-btn">Order Now</button>
      </nav>

      {/* Hero */}
      <section className="hero-section" id="hero">
        <div className="hero-bg" />
        <div className="hero-web" />
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">🕷️ Limited Edition 2026</span>
            <h1 className="hero-title">
              <span className="line1">The Ultimate</span>
              <span className="line2">Spider-Man</span>
              <span className="line3">Premium Costume</span>
            </h1>
            <p className="hero-desc">
              Crafted with cutting-edge fabric technology and ultra-realistic web 
              pattern detailing. Feel the power of the web-slinger with our most 
              advanced suit yet.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" id="hero-order-btn">Order Now — $299</button>
              <button className="btn-outline" id="hero-details-btn">View Details</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Suits Sold</span>
              </div>
              <div className="stat">
                <span className="stat-number">4.9★</span>
                <span className="stat-label">Rating</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Premium</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-glow" />
            <img src={costumeImg} alt="Spider-Man Premium Costume" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Why Choose Us</div>
          <h2 className="section-title">Engineered for Heroes</h2>
          <p className="section-subtitle">Every detail crafted to perfection for the ultimate Spider-Man experience</p>
        </div>
        <div className="features-grid">
          {[
            { icon: '🕸️', title: 'Web-Pattern Tech', desc: 'Precision-raised 3D web pattern across the entire suit using advanced textile embossing technology.' },
            { icon: '💪', title: '4-Way Stretch', desc: 'Military-grade flex fabric allows complete range of motion for web-swinging and wall-crawling.' },
            { icon: '🎨', title: 'Movie-Accurate Colors', desc: 'Pantone-matched red and blue dyes that resist fading even after 100+ washes.' },
            { icon: '🛡️', title: 'Reinforced Zones', desc: 'Double-layered knees, elbows, and high-wear areas for maximum durability.' },
            { icon: '👁️', title: 'Magnetic Lenses', desc: 'Detachable magnetic eye lenses with anti-fog mesh for perfect visibility.' },
            { icon: '🌡️', title: 'Climate Adaptive', desc: 'Moisture-wicking interior with breathable mesh panels to keep you cool under pressure.' },
          ].map((f, i) => (
            <div className="feature-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase 1 */}
      <section className="showcase-section" id="showcase">
        <div className="showcase-content reveal" ref={addRevealRef}>
          <div className="showcase-image">
            <img src={detailImg} alt="Costume Detail" />
          </div>
          <div className="showcase-text">
            <div className="section-tag">Craftsmanship</div>
            <h2>Every Thread <span style={{ color: 'var(--red)' }}>Tells a Story</span></h2>
            <p>Our artisans spend over 40 hours hand-finishing each suit. From the raised web-lines to the iconic spider emblem, every detail is a tribute to the legacy of Spider-Man.</p>
            <ul className="showcase-list">
              <li>Hand-stitched spider emblem with metallic threading</li>
              <li>Seamless body construction with hidden YKK zipper</li>
              <li>Anti-microbial interior lining</li>
              <li>UV-resistant coloring that stays vibrant</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Showcase 2 */}
      <section className="showcase-section">
        <div className="showcase-content reverse reveal" ref={addRevealRef}>
          <div className="showcase-image">
            <img src={costumeImg} alt="Full Costume View" />
          </div>
          <div className="showcase-text">
            <div className="section-tag">Performance</div>
            <h2>Built for <span style={{ color: 'var(--red)' }}>Action</span></h2>
            <p>Whether you are cosplaying at conventions, performing stunts, or just feeling like a hero — this suit moves with you, not against you.</p>
            <ul className="showcase-list">
              <li>360° flexibility for any pose or movement</li>
              <li>Reinforced seams rated for dynamic activity</li>
              <li>Available in 12 sizes — XS to 4XL</li>
              <li>Custom tailoring option available</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="specs-section" id="specs">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Specifications</div>
          <h2 className="section-title">The Numbers Speak</h2>
          <p className="section-subtitle">Performance metrics that set us apart</p>
        </div>
        <div className="specs-grid">
          {[
            { value: '98%', label: 'Stretch Recovery' },
            { value: '40+', label: 'Hours Crafting' },
            { value: '12', label: 'Size Options' },
            { value: '4.9', label: 'Customer Rating' },
          ].map((s, i) => (
            <div className="spec-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="spec-value">{s.value}</div>
              <div className="spec-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="reveal" ref={addRevealRef}>
          <h2>Ready to Become <span style={{ color: 'var(--red)' }}>Spider-Man</span>?</h2>
          <p>Join 50,000+ heroes who already own the ultimate suit.</p>
          <div className="cta-price">
            <span className="original">$499</span>
            <span className="amount">$299</span>
          </div>
          <button className="btn-primary" id="cta-order-btn" style={{ fontSize: '18px', padding: '20px 48px' }}>
            Order Your Suit Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">SPIDER-SUIT</div>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#showcase">Details</a>
          <a href="#specs">Specs</a>
          <a href="#cta">Pricing</a>
        </div>
        <p>© 2026 Spider-Suit. This is a fan-made project. Spider-Man is a trademark of Marvel.</p>
      </footer>
    </>
  )
}

export default App
