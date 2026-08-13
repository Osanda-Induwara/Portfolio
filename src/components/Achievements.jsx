import { SectionWrapper, FadeItem } from './SectionWrapper';
import { ACHIEVEMENTS } from '../data/placeholders';
import styles from './Achievements.module.css';

export default function Achievements() {
  const doubled = [...ACHIEVEMENTS, ...ACHIEVEMENTS];

  return (
    <SectionWrapper id="achievements" className={`section ${styles.achievements}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">06 — Achievements</span>
          <h2 className="sectionTitle">Recognition & Honors</h2>
        </FadeItem>

        <FadeItem className={styles.tickerWrap}>
          <div className={styles.ticker}>
            {doubled.map((item, i) => (
              <div key={`${item.text}-${i}`} className={styles.tickerItem}>
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.text}>{item.text}</span>
                <span className={styles.separator}>◆</span>
              </div>
            ))}
          </div>
        </FadeItem>

        <div className={styles.list}>
          {ACHIEVEMENTS.map((item, i) => (
            <FadeItem key={item.text} className={styles.listItem} delay={i * 0.08}>
              <span className={styles.listIcon}>{item.icon}</span>
              <span className={styles.listText}>{item.text}</span>
            </FadeItem>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
