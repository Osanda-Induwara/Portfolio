import { SectionWrapper, FadeItem } from './SectionWrapper';
import { CERTIFICATIONS, PLACEHOLDERS } from '../data/placeholders';
import styles from './Certifications.module.css';

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" className={`section ${styles.certifications}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">04 — Certifications</span>
          <h2 className="sectionTitle">Credentials & Learning</h2>
        </FadeItem>

        <div className={styles.grid}>
          {CERTIFICATIONS.map((cert, i) => (
            <FadeItem key={cert.title} className={styles.card} delay={i * 0.1}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{cert.icon}</span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                {cert.inProgress ? (
                  <span className={styles.statusText}>In Progress</span>
                ) : (
                  <a
                    href={cert.verifyUrl || PLACEHOLDERS.CERT_VERIFY_URL}
                    className={styles.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify Credential →
                  </a>
                )}
              </div>
              <div
                className={cert.inProgress ? styles.badgeRibbonInProgress : styles.badgeRibbon}
                aria-hidden="true"
              >
                <span>{cert.inProgress ? 'In Progress' : 'Verified'}</span>
              </div>
            </FadeItem>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
