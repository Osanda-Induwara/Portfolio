import { motion } from 'framer-motion';
import { SectionWrapper, FadeItem } from './SectionWrapper';
import { SKILL_GROUPS } from '../data/placeholders';
import styles from './Skills.module.css';

function SkillRing({ level, delay }) {
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className={styles.ringWrapper}>
      <svg className={styles.ringSvg} viewBox="0 0 80 80">
        <circle className={styles.ringBg} cx="40" cy="40" r="36" />
        <motion.circle
          className={styles.ringFill}
          cx="40"
          cy="40"
          r="36"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className={styles.ringValue}>{level}%</span>
    </div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">02 — Skills</span>
          <h2 className="sectionTitle">Technical Arsenal</h2>
          <p className="sectionSubtitle">
            A multidisciplinary toolkit spanning machine learning, full stack
            engineering, and systems design.
          </p>
        </FadeItem>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, i) => (
            <FadeItem key={group.title} className={styles.card} delay={i * 0.08}>
              <div className={styles.cardHeader}>
                <SkillRing level={group.level} delay={i * 0.1} />
                <div>
                  <span className={styles.cardIcon}>{group.icon}</span>
                  <h3 className={styles.cardTitle}>{group.title}</h3>
                </div>
              </div>
              <div className={styles.badges}>
                {group.skills.map((skill) => (
                  <span key={skill} className={styles.badge}>
                    {skill}
                  </span>
                ))}
              </div>
            </FadeItem>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
