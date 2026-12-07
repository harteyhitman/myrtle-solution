'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FiChevronDown,
  FiTarget,
  FiCheckCircle,
  FiZap,
  FiCheck,
  FiFileText,
  FiVideo,
  FiMic,
  FiAward,
  FiUser,
  FiEdit3,
  FiBarChart2,
  FiMonitor,
  FiUsers,
  FiTool,
  FiClock,
  FiCalendar,
  FiDollarSign,
} from 'react-icons/fi';
import type { CategoryInfo, Offering } from '../../data/offerings';
import {
  cardPrice,
  enquiryHref,
  offeringCtaLabel,
  tierBadgeLabel,
} from '../../data/offerings';
import styles from './Offerings.module.scss';

const accentClass: Record<string, string> = {
  indigo: styles.accentIndigo,
  emerald: styles.accentEmerald,
  amber: styles.accentAmber,
  purple: styles.accentPurple,
  teal: styles.accentTeal,
};

function formatIcon(format: string) {
  const f = format.toLowerCase();
  if (f.includes('pdf') || f.includes('download') || f.includes('guide'))
    return <FiFileText />;
  if (f.includes('webinar') || f.includes('recording') || f.includes('on-demand'))
    return <FiVideo />;
  if (f.includes('facilitat') || f.includes('session') || f.includes('cohort'))
    return <FiMic />;
  if (f.includes('spotlight') || f.includes('celebration') || f.includes('master class') || f.includes('intensive'))
    return <FiAward />;
  if (f.includes('1:1') || f.includes('coaching')) return <FiUser />;
  if (f.includes('assignment') || f.includes('hands-on')) return <FiEdit3 />;
  if (f.includes('data') || f.includes('analysis') || f.includes('exercise'))
    return <FiBarChart2 />;
  if (f.includes('service') || f.includes('managed') || f.includes('retainer') || f.includes('embed'))
    return <FiTool />;
  if (f.includes('time') || f.includes('hour')) return <FiClock />;
  return <FiMonitor />;
}

interface OfferingCardProps {
  offering: Offering;
  category: CategoryInfo;
}

export default function OfferingCard({ offering, category }: OfferingCardProps) {
  const [open, setOpen] = useState(false);
  const accent = accentClass[category.accent];
  const price = cardPrice(offering);
  const pricePillClass =
    price === 'Custom'
      ? styles.pillPriceNavy
      : offering.category === 'huddle'
        ? styles.pillPriceEmerald
        : offering.category === 'guides' || offering.category === 'master-class'
          ? ''
          : styles.pillPriceTeal;

  return (
    <div className={`${styles.productCard} ${accent}`}>
      <div className={styles.cardBody}>
        <div className={styles.cardTopRow}>
          <span className={styles.pillCategory}>
            {category.slug === 'guides' ? 'Guide' : category.shortName}
          </span>
          {price && (
            <span className={`${styles.pillPrice} ${pricePillClass}`}>{price}</span>
          )}
        </div>
        <h3 className={styles.cardTitle}>{offering.name}</h3>
        <p className={styles.cardDesc}>{offering.description}</p>
        <div className={styles.idealFor}>
          <FiTarget />
          <span>Ideal For: {offering.idealFor}</span>
        </div>
        <button
          type="button"
          className={`${styles.learnMore} ${open ? styles.open : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          Learn More <FiChevronDown />
        </button>
      </div>

      <div className={`${styles.detailPanel} ${open ? styles.open : ''}`}>
        <div className={styles.detailInner}>
          <p className={styles.detailDesc}>{offering.description}</p>

          <h4 className={styles.detailHeading}>
            <FiCheckCircle /> Key Outcomes
          </h4>
          <ul className={styles.detailList}>
            {offering.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          <div className={styles.valueBox}>
            <h4>
              <FiZap /> Value Proposition
            </h4>
            <p>{offering.valueProp}</p>
          </div>

          <div className={styles.formatRow}>
            {formatIcon(offering.format)}
            <span>
              <strong>Format:</strong> {offering.format}
            </span>
          </div>

          <div className={styles.pricingSection}>
            <h4 className={styles.detailHeading}>
              <FiDollarSign /> Pricing
            </h4>
            <div className={styles.tierRow}>
              {offering.pricing.map((tier) => (
                <div
                  key={tier.name}
                  className={`${styles.tierCard} ${
                    tier.highlighted ? styles.highlighted : ''
                  }`}
                >
                  {tier.highlighted && (
                    <span className={styles.popularBadge}>
                      {tierBadgeLabel(offering)}
                    </span>
                  )}
                  <div className={styles.tierName}>{tier.name}</div>
                  {tier.price && (
                    <div
                      className={`${styles.tierPrice} ${
                        tier.price.length > 10 ? styles.large : ''
                      }`}
                    >
                      <span className={styles.amount}>{tier.price}</span>
                    </div>
                  )}
                  {tier.period && (
                    <div className={styles.tierPeriod}>{tier.period}</div>
                  )}
                  <ul className={styles.tierFeatures}>
                    {tier.features.map((f) => (
                      <li key={f}>
                        <FiCheck /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {offering.priceNote && (
              <p className={styles.priceNote}>{offering.priceNote}</p>
            )}
          </div>

          <div className={styles.detailCta}>
            <Link href={enquiryHref(offering)}>
              {offeringCtaLabel(offering.category)} <FiCalendar />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
