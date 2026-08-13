import { SectionWrapper, FadeItem } from './SectionWrapper';
import { EDUCATION } from '../data/placeholders';
import styles from './Education.module.css';

export default function Education() {
  return (
    <SectionWrapper id="education" className={`section ${styles.education}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">05 — Education</span>
          <h2 className="sectionTitle">Academic Journey</h2>
          <p className="sectionSubtitle">
            A foundation built on rigorous science education and progressive
            specialization in computer science.
          </p>
        </FadeItem>

        <div className={styles.timeline}>
          {EDUCATION.map((item, i) => (
            <FadeItem key={item.degree} className={styles.item} delay={i * 0.12}>
              <div className={styles.marker}>
                <span className={`${styles.dot} ${item.current ? styles.dotCurrent : ''}`} />
                {i < EDUCATION.length - 1 && <span className={styles.line} />}
              </div>

              <div className={`${styles.card} ${item.current ? styles.cardCurrent : ''}`}>
                <div className={styles.period}>{item.period}</div>
                <h3 className={styles.degree}>{item.degree}</h3>
                <p className={styles.institution}>{item.institution}</p>
                {item.detail && (
                  <span className={styles.detail}>{item.detail}</span>
                )}
                {item.current && (
                  <span className={styles.currentBadge}>Current</span>
                )}
              </div>
            </FadeItem>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
