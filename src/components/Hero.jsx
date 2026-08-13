import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PLACEHOLDERS, TYPEWRITER_ROLES } from '../data/placeholders';
import NeuralBackground from './NeuralBackground';
import styles from './Hero.module.css';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPEWRITER_ROLES[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPEWRITER_ROLES.length);
      }, 400);
    } else {
      const speed = isDeleting ? 45 : 80;
      timeout = setTimeout(() => {
        const next = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(next);
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      <NeuralBackground />

      <div className={styles.content}>
        {/* <motion.div
          className={styles.badge}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className={styles.badgeDot} />
          Available for AI/ML Internships
        </motion.div> */}

        <div className={styles.identityRow}>
          <motion.div
            className={styles.avatarPlaceholder}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            aria-label="Profile photo"
          >
            <img src="/profile.jpg" alt="Profile" className={styles.avatarImage} />
          </motion.div>

          <motion.h1
            className={styles.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            Osanda{' '}
            <span className={styles.lastName}>{PLACEHOLDERS.LAST_NAME}</span>
          </motion.h1>
        </div>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Building intelligent systems. One model at a time.
        </motion.p>

        <motion.div
          className={styles.typewriter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <span className={styles.typewriterLabel}>I am a</span>
          <span className={styles.typewriterText}>
            {displayText}
            <span className={styles.cursor}>|</span>
          </span>
        </motion.div>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <button className={styles.btnPrimary} onClick={scrollToProjects}>
            View Projects
          </button>
          <a
            href={PLACEHOLDERS.CV_DOWNLOAD_URL}
            className={styles.btnSecondary}
            download
          >
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span>Scroll to explore</span>
        <div className={styles.scrollLine} />
      </motion.div>
    </section>
  );
}
