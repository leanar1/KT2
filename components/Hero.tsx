import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <p className={styles.eyebrow}>Your Day, in Perfect Rhythm.</p>
      <h1 className={styles.title}>
        Work Smarter,
        <br />
        Not Harder
      </h1>
      <p className={styles.subtitle}>
        Take control of your time with our all-in-one productivity app. Organize
        tasks, track progress, and focus on what matters—without the overwhelm.
      </p>
      <button className={styles.cta}>TRY IT FOR FREE →</button>
      <div className={styles.phoneWrap}>
        <div className={styles.phone} />
      </div>
    </section>
  );
}