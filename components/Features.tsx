import styles from './Features.module.css';

interface Feature {
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    title: 'Smart Task Management',
    description:
      'Easily create, categorize, and prioritize tasks with a drag-and-drop interface that adapts to your workflow.',
  },
  {
    title: 'Integrated Calendar & Deadlines',
    description:
      'Stay ahead of your schedule with a built-in calendar that syncs across all your devices and reminds you before deadlines hit.',
  },
  {
    title: 'Focus Mode',
    description:
      'Eliminate distractions with a minimalist interface and time-blocking tools that help you get into deep work—fast.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.top}>
        <h2 className={styles.heading}>
          Designed to
          <br />
          Help You Do
          <br />
          More <em className={styles.italic}>With Less</em>
          <br />
          <em className={styles.italic}>Stress</em>
        </h2>
        <p className={styles.lead}>
          Our productivity app is built for modern professionals who want to stay
          organized, focused, and in control.
        </p>
      </div>
      <div className={styles.grid}>
        {features.map((f) => (
          <div key={f.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardText}>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}