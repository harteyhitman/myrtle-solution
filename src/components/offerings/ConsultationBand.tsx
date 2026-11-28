import Button from '../Button/Button';
import styles from './Offerings.module.scss';

export default function ConsultationBand() {
  return (
    <section className={styles.ctaBand}>
      <div className={styles.geometricPattern} />
      <div className="container">
        <h2>Not sure where to start?</h2>
        <p>
          Whether you&apos;re launching your PM career, building a PMO, or
          scaling your organization&apos;s delivery capabilities — book a
          discovery call and we&apos;ll point you to the right offering.
        </p>
        <Button href="/navbar/contactus" variant="gold" size="lg" as="link">
          Book a Discovery Call
        </Button>
      </div>
    </section>
  );
}
