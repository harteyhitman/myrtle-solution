'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  FiBookOpen,
  FiUsers,
  FiHeart,
  FiAward,
  FiBriefcase,
} from 'react-icons/fi';
import type { CategoryInfo, Offering, OfferingCategory } from '../../data/offerings';
import { categoryHref } from '../../data/offerings';
import OfferingCard from './OfferingCard';
import styles from './Offerings.module.scss';

const categoryIcons: Record<string, ReactNode> = {
  book: <FiBookOpen />,
  users: <FiUsers />,
  heart: <FiHeart />,
  award: <FiAward />,
  briefcase: <FiBriefcase />,
};

const accentClass: Record<string, string> = {
  indigo: styles.accentIndigo,
  emerald: styles.accentEmerald,
  amber: styles.accentAmber,
  purple: styles.accentPurple,
  teal: styles.accentTeal,
};

interface CatalogBrowserProps {
  categories: CategoryInfo[];
  offerings: Offering[];
  /** 'filter' = pills filter on-page sections; 'links' = pills navigate to category pages */
  mode?: 'filter' | 'links';
}

export default function CatalogBrowser({
  categories,
  offerings,
  mode = 'filter',
}: CatalogBrowserProps) {
  const [active, setActive] = useState<OfferingCategory | 'all'>('all');
  const filterBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      filterBarRef.current?.classList.toggle(
        styles.stuck,
        window.scrollY > 600
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pillLabel = (c: CategoryInfo) => c.name;

  return (
    <>
      <div className={styles.filterBar} id="filter-bar" ref={filterBarRef}>
        <div className="container">
          <div className={styles.filterInner}>
            {mode === 'filter' ? (
              <button
                type="button"
                className={`${styles.filterPill} ${active === 'all' ? styles.active : ''}`}
                onClick={() => setActive('all')}
              >
                All
              </button>
            ) : (
              <Link href="/project-excellence" className={styles.filterPill}>
                All
              </Link>
            )}
            {categories.map((c) =>
              mode === 'filter' ? (
                <button
                  key={c.slug}
                  type="button"
                  className={`${styles.filterPill} ${active === c.slug ? styles.active : ''}`}
                  onClick={() => setActive(c.slug)}
                >
                  {pillLabel(c)}
                </button>
              ) : (
                <Link
                  key={c.slug}
                  href={categoryHref(c.slug)}
                  className={`${styles.filterPill} ${active === c.slug ? styles.active : ''}`}
                >
                  {pillLabel(c)}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      <section className={styles.catalog} id="catalog">
        <div className="container">
          {categories.map((category) => {
            const items = offerings.filter((o) => o.category === category.slug);
            const visible = mode === 'filter' && active !== 'all' && active !== category.slug;
            if (items.length === 0) return null;

            return (
              <div
                key={category.slug}
                id={`${category.slug}-section`}
                className={styles.categorySection}
                style={visible ? { display: 'none' } : undefined}
              >
                <div className={styles.categoryHeader}>
                  <div
                    className={`${styles.iconBox} ${accentClass[category.accent]}`}
                    style={{ background: 'var(--acc-light)', color: 'var(--acc)' }}
                  >
                    {categoryIcons[category.icon]}
                  </div>
                  <h2>{category.name}</h2>
                </div>
                <p className={styles.categoryDesc}>{category.description}</p>
                <div
                  className={`${styles.offeringGrid} ${
                    category.slug === 'coaching' ||
                    category.slug === 'master-class' ||
                    category.slug === 'consulting'
                      ? styles.offeringGridTwo
                      : ''
                  }`}
                >
                  {items.map((offering) => (
                    <OfferingCard
                      key={offering.id}
                      offering={offering}
                      category={category}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
