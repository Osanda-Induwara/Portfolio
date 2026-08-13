import { SectionWrapper, FadeItem } from './SectionWrapper';
import { STAT_CARDS } from '../data/placeholders';
import styles from './About.module.css';

export default function About() {
  return (
    <SectionWrapper id="about" className={`section ${styles.about}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">01 — About</span>
          <h2 className="sectionTitle">The Mind Behind the Models</h2>
        </FadeItem>

        <div className={styles.grid}>
          <FadeItem className={styles.bio}>
            <p>
              Undergraduate Computer Science student at{' '}
              <strong>University of Kelaniya</strong>, Sri Lanka (GPA 3.41/4.00).
              Passionate about machine learning, multimodal AI, and building
              real world intelligent systems.
            </p>
            <p>
              My journey spans both full stack development and ML research. I
              believe the best AI engineers understand the entire stack, from
              data pipelines to deployment.
            </p>
          </FadeItem>

          <div className={styles.stats}>
            {STAT_CARDS.map((stat, i) => (
              <FadeItem key={stat.label} className={styles.statCard} delay={i * 0.1}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </FadeItem>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
