import Link from 'next/link';
import ScrollAnimation from '../ScrollAnimation/ScrollAnimation';
import CategoryCard from '../offerings/CategoryCard';
import { categories } from '../../data/offerings';
import styles from '../offerings/Offerings.module.scss';

export default function ProjectExcellenceSection() {
  return (
    <section className={styles.homeSection}>
      <div className={styles.geometricPattern} />
      <div className="container">
        <ScrollAnimation animation="fadeInUp">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Project &amp; Leadership Excellence</span>
            <h2>Empowering Project Leaders. Building Organizational Excellence.</h2>
            <p>
              From your first Project Charter to building an enterprise PMO —
              guides, community, coaching, master classes, and consulting for
              every stage of your project leadership journey.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fadeInUp" delay={150}>
          <div className={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} compact dark />
            ))}
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fadeInUp" delay={250}>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link
              href="/project-excellence"
              style={{
                fontWeight: 600,
                color: 'var(--accent)',
                textDecoration: 'none',
              }}
            >
              Explore all 18 offerings →
            </Link>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
