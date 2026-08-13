import { SectionWrapper, FadeItem } from './SectionWrapper';
import { PROJECTS, PROJECT_CATEGORIES, PLACEHOLDERS } from '../data/placeholders';
import styles from './Projects.module.css';

export default function Projects() {
  const mlProjects = PROJECTS.filter((p) => p.category === 'ml');

  return (
    <SectionWrapper id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <FadeItem>
          <span className="sectionLabel">03 — Projects</span>
          <h2 className="sectionTitle">Built & Building</h2>
          <p className="sectionSubtitle">
            From machine learning models in development to web platforms and
            desktop applications. Each project reflects a commitment to
            intelligent, real world solutions.
          </p>
        </FadeItem>

        <FadeItem className={styles.categoryHeader}>
          <h3 className={styles.categoryTitle}>
            <span className={styles.categoryIcon}>🧠</span>
            Machine Learning
          </h3>
        </FadeItem>

        <div className={`${styles.grid} ${styles.gridFeatured}`}>
          {mlProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.1} featured />
          ))}
        </div>

        {PROJECT_CATEGORIES.map((category) => {
          const categoryProjects = PROJECTS.filter((p) => p.category === category.id);
          if (categoryProjects.length === 0) return null;

          return (
            <div key={category.id}>
              <FadeItem className={styles.categoryHeader}>
                <h3 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>{category.icon}</span>
                  {category.title}
                </h3>
                <p className={styles.categorySubtitle}>{category.subtitle}</p>
              </FadeItem>

              <div className={styles.grid}>
                {categoryProjects.map((project, i) => (
                  <ProjectCard key={project.title} project={project} delay={i * 0.08} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

function ProjectCard({ project, delay = 0, featured = false }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <FadeItem
      className={`${styles.card} ${featured ? styles.cardFeatured : ''}`}
      delay={delay}
      onMouseMove={handleMouseMove}
    >
      <div className={styles.cardGlow} aria-hidden="true" />

      <div className={styles.cardTop}>
        <div className={styles.badges}>
          {project.category === 'ml' && (
            <span className={styles.mlBadge}>AI/ML</span>
          )}
          {project.inProgress && (
            <span className={styles.progressBadge}>IN PROGRESS</span>
          )}
        </div>
        <a
          href={PLACEHOLDERS.GITHUB_PROJECT_URL}
          className={styles.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on GitHub`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.37 1.23-3.21-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.21 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
      </div>

      <h4 className={styles.cardTitle}>{project.title}</h4>
      <p className={styles.cardDesc}>{project.description}</p>

      <div className={styles.stack}>
        {project.stack.map((tech) => (
          <span key={tech} className={styles.stackTag}>
            {tech}
          </span>
        ))}
      </div>
    </FadeItem>
  );
}
