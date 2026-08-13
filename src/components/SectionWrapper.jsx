import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function SectionWrapper({ id, className, children }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
    >
      {children}
    </motion.section>
  );
}

export function FadeItem({ children, className, delay = 0, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: itemVariants.hidden,
        visible: {
          ...itemVariants.visible,
          transition: { ...itemVariants.visible.transition, delay },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
