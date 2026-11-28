import Link from 'next/link';
import type { CategoryInfo } from '../../data/offerings';
import { categoryHref, offerings } from '../../data/offerings';
import styles from './Offerings.module.scss';

interface CategoryCardProps {
  category: CategoryInfo;
  compact?: boolean;
  dark?: boolean;
}

export default function CategoryCard({ category, compact = false, dark = false }: CategoryCardProps) {
  const count = offerings.filter((o) => o.category === category.slug).length;

  return (
    <Link
      href={categoryHref(category.slug)}
      className={`${styles.categoryCard} ${dark ? styles.categoryCardDark : ''}`}
    >
      <span className={styles.cardMeta}>
        {count} offering{count === 1 ? '' : 's'}
      </span>
      <h3>{category.name}</h3>
      {!compact && <p>{category.description}</p>}
      <span className={styles.cardLink}>Explore {category.shortName}</span>
    </Link>
  );
}
