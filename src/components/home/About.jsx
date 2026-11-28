import { memo } from 'react';

/* Static markup for the About section.
   Uses existing class hooks (.section-intro, .card-tilt-3d, .value-prop-card,
   data-lucide) so legacy reveal, tilt, and icon scripts decorate this DOM after mount. */
function About() {
  return (
    <section className="section-intro" id="about">
      <div className="container">
        <div className="intro-header-block about-header-block">
          <span className="section-kicker reveal-scale">
            About VELLORETECH
          </span>
          <h2 className="section-headline reveal-text">
            Engineering Practical Software That Runs Real Businesses.
          </h2>
          <p className="body-lead about-lead">
            Headquartered in Vellore and trusted across Tamil Nadu, we design, deploy, and support POS billing, CRM, payroll, campus ERP, and custom web platforms engineered for everyday speed and zero downtime.
          </p>
        </div>

        <div className="about-bento-showcase">
          <div className="about-story-card card-tilt-3d">
            <div className="about-studio-pill">
              <i data-lucide="map-pin" className="lucide-xs" aria-hidden="true"></i>
              <span>Vellore, Tamil Nadu • Product &amp; Systems Studio</span>
            </div>

            <h3 className="about-story-title">
              Built from the billing counter up, tailored for Indian operations.
            </h3>

            <p className="about-story-desc">
              We partner directly with retail stores, restaurants, textile showrooms, distributors, and educational institutions to replace fragmented spreadsheets with fast, unified systems that staff master on day one.
            </p>

            <div className="about-trust-list">
              <div className="about-trust-item">
                <i data-lucide="check-circle-2" className="lucide-sm" aria-hidden="true"></i>
                <span>On-Site Setup &amp; Staff Training</span>
              </div>
              <div className="about-trust-item">
                <i data-lucide="check-circle-2" className="lucide-sm" aria-hidden="true"></i>
                <span>GST-Ready &amp; Offline Resilient</span>
              </div>
              <div className="about-trust-item">
                <i data-lucide="check-circle-2" className="lucide-sm" aria-hidden="true"></i>
                <span>Direct Engineer Support</span>
              </div>
            </div>

            <div className="about-story-actions">
              <a href="#solutions" className="btn btn-white btn-sm">
                <i data-lucide="layers" className="lucide-sm" aria-hidden="true"></i>
                <span>Explore Solutions</span>
              </a>
              <a href="#contact" className="about-ghost-link">
                <span>Book Free On-Site Demo</span>
                <i data-lucide="arrow-right" className="lucide-sm" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div className="about-metrics-grid">
            <div className="about-metric-tile card-tilt-3d">
              <div className="about-metric-icon">
                <i data-lucide="clock" className="lucide-md" aria-hidden="true"></i>
              </div>
              <div className="about-metric-value">15 min</div>
              <div className="about-metric-label">Priority Desk Response</div>
              <p className="about-metric-note">
                Direct consultation with our solutions engineering team.
              </p>
            </div>

            <div className="about-metric-tile card-tilt-3d">
              <div className="about-metric-icon">
                <i data-lucide="wifi-off" className="lucide-md" aria-hidden="true"></i>
              </div>
              <div className="about-metric-value">99.9%</div>
              <div className="about-metric-label">Offline &amp; Cloud Uptime</div>
              <p className="about-metric-note">
                Keep billing counters running smoothly even if internet drops.
              </p>
            </div>

            <div className="about-metric-tile card-tilt-3d">
              <div className="about-metric-icon">
                <i data-lucide="cpu" className="lucide-md" aria-hidden="true"></i>
              </div>
              <div className="about-metric-value">6+ Suites</div>
              <div className="about-metric-label">Unified Product Stack</div>
              <p className="about-metric-note">
                POS Billing, NammaCRM, Payroll, School ERP, AI &amp; Web.
              </p>
            </div>

            <div className="about-metric-tile card-tilt-3d">
              <div className="about-metric-icon">
                <i data-lucide="database" className="lucide-md" aria-hidden="true"></i>
              </div>
              <div className="about-metric-value">100%</div>
              <div className="about-metric-label">Private Data Ownership</div>
              <p className="about-metric-note">
                Your sales, payroll, and customer records stay strictly yours.
              </p>
            </div>
          </div>
        </div>

        <div className="value-props-grid">
          <div className="value-prop-card card-tilt-3d">
            <div className="value-card-top">
              <span className="card-num-kicker">VALUE 01</span>
              <span className="value-card-icon">
                <i data-lucide="sparkles" className="lucide-sm" aria-hidden="true"></i>
              </span>
            </div>
            <h3 className="value-card-title">Innovation</h3>
            <p className="value-card-desc">
              We leverage modern technology stacks, intelligent automation and refined user experience principles to solve complex organizational challenges.
            </p>
          </div>

          <div className="value-prop-card card-tilt-3d">
            <div className="value-card-top">
              <span className="card-num-kicker">VALUE 02</span>
              <span className="value-card-icon">
                <i data-lucide="shield-check" className="lucide-sm" aria-hidden="true"></i>
              </span>
            </div>
            <h3 className="value-card-title">Reliability</h3>
            <p className="value-card-desc">
              Our software architectures are engineered for resilience, continuous operational availability, data protection and zero-interruption commercial workflows.
            </p>
          </div>

          <div className="value-prop-card card-tilt-3d">
            <div className="value-card-top">
              <span className="card-num-kicker">VALUE 03</span>
              <span className="value-card-icon">
                <i data-lucide="trending-up" className="lucide-sm" aria-hidden="true"></i>
              </span>
            </div>
            <h3 className="value-card-title">Business-Focused Solutions</h3>
            <p className="value-card-desc">
              We design software around actual commercial operations, ensuring immediate utility, streamlined staff adoption and tangible bottom-line growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(About);
