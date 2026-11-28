import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import CatalogBrowser from './CatalogBrowser';
import ConsultationBand from './ConsultationBand';
import { categories, getOfferingsByCategory, type OfferingCategory } from '../../data/offerings';
import styles from './Offerings.module.scss';

export default function CategoryPageShell({ slug }: { slug: OfferingCategory }) {
  const category = categories.find((c) => c.slug === slug);
  if (!category) return null;

  return (
    <>
      <Navbar />
      <section className={styles.explorerHeader}>
        <div className={styles.geometricPattern} />
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>
              <span className={styles.pulseDot} />
              Project Excellence
            </div>
            <h1>
              {category.name} <span className={styles.gold}>Excellence</span>
            </h1>
            <p className={styles.description}>{category.description}</p>
            <p className={styles.description} style={{ marginTop: 'var(--space-2)' }}>
              {category.audience}
            </p>
          </div>
        </div>
      </section>

      <CatalogBrowser
        categories={categories}
        offerings={getOfferingsByCategory(slug)}
        mode="links"
      />
      <ConsultationBand />
      <Footer />
    </>
  );
}
