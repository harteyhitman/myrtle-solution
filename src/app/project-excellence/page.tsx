import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FiLayers,
  FiPackage,
  FiGlobe,
  FiDollarSign,
  FiCrosshair,
  FiRefreshCw,
  FiTrendingUp,
  FiUsers,
  FiArrowRight,
} from 'react-icons/fi';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CatalogBrowser from '../../components/offerings/CatalogBrowser';
import { categories, offerings } from '../../data/offerings';
import styles from '../../components/offerings/Offerings.module.scss';

export const metadata: Metadata = {
  title: 'Project Excellence | Myrtle Solutions',
  description:
    'Project management consulting, coaching, master classes, community learning, and practitioner-built guides — empowering project leaders and building organizational excellence.',
};

const whyCards = [
  {
    icon: <FiCrosshair />,
    title: 'Practitioner-Built',
    text: 'Every offering is designed by practitioners who\u2019ve done the work — not just theorists.',
    accent: styles.accentTeal,
  },
  {
    icon: <FiRefreshCw />,
    title: 'End-to-End Support',
    text: 'From guides and community to coaching and full consulting — we meet you at every stage.',
    accent: styles.accentIndigo,
  },
  {
    icon: <FiTrendingUp />,
    title: 'Results-Focused',
    text: 'We measure success by your outcomes — promotions earned, PMOs launched, teams transformed.',
    accent: styles.accentAmber,
  },
  {
    icon: <FiUsers />,
    title: 'Relationship-Driven',
    text: 'We build lasting partnerships, not transactional engagements.',
    accent: styles.accentPurple,
  },
];

export default function ProjectExcellenceHub() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className={styles.explorerHeader}>
        <div className={styles.geometricPattern} />
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>
              <span className={styles.pulseDot} />
              Project Management Consulting &amp; Coaching
            </div>
            <h1>
              Empowering Project Leaders.
              <br className={styles.heroBreak} />{' '}
              <span className={styles.gold}>Building Organizational Excellence.</span>
            </h1>
            <p className={styles.description}>
              From your first Project Charter to building an enterprise PMO —
              Myrtle Solutions meets you where you are and takes you where you
              want to go.
            </p>
            <div className={styles.ctaRow}>
              <a href="#catalog" className={styles.ctaPrimary}>
                Explore Our Offerings <FiArrowRight />
              </a>
              <Link href="/navbar/contactus" className={styles.ctaSecondary}>
                Connect With Us
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          <div className="container">
            <div className={styles.statsInner}>
              <div className={styles.statItem}>
                <FiLayers /> 5 Service Areas
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <FiPackage /> 18 Offerings
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <FiGlobe /> Trusted by Professionals Worldwide
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <FiDollarSign /> Flexible Pricing for Every Stage
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER + CATALOG */}
      <CatalogBrowser categories={categories} offerings={offerings} mode="filter" />

      {/* WHY MYRTLE */}
      <section className={styles.whySection}>
        <div className="container">
          <div className={styles.whyHeader}>
            <span className={styles.whyBadge}>WHY MYRTLE SOLUTIONS</span>
            <h2>Built by Practitioners. Driven by Results.</h2>
            <p>
              We&apos;re not just consultants — we&apos;re practitioners who&apos;ve
              led the projects, built the PMOs, and navigated the career
              transitions we teach.
            </p>
          </div>
          <div className={styles.whyGrid}>
            {whyCards.map((card) => (
              <div key={card.title} className={styles.whyCard}>
                <div
                  className={`${styles.iconBox} ${card.accent}`}
                  style={{ background: 'var(--acc-light)', color: 'var(--acc)' }}
                >
                  {card.icon}
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className={styles.ctaBand}>
        <div className={styles.geoWrap}>
          <div className={styles.geometricPattern} />
        </div>
        <div className={styles.ctaInner}>
          <h2>Ready to Take the Next Step?</h2>
          <p>
            Whether you&apos;re launching your PM career, building a PMO, or
            scaling your organization&apos;s delivery capabilities — we&apos;re
            here to help.
          </p>
          <Link href="/navbar/contactus" className={styles.ctaPrimary}>
            Book a Discovery Call <FiArrowRight />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
