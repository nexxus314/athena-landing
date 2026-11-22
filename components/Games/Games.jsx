import Reveal from "@/components/Reveal";
import { games } from "@/lib/content";
import styles from "./Games.module.css";

export default function Games() {
  const half = Math.ceil(games.length / 2);
  return (
    <section id="games" className={styles.games}>
      <Reveal className={`wrap ${styles.head}`}>
        <p className="eyebrow">The library</p>
        <h2 className="display">150+ games installed.</h2>
      </Reveal>
      <Marquee items={games.slice(0, half)} />
      <Marquee items={games.slice(half)} reverse />
    </section>
  );
}

// Two identical groups side by side; the track slides -50% and loops seamlessly.
function Marquee({ items, reverse }) {
  const group = items.map((g) => <span key={g}>{g}</span>);
  return (
    <div className={`${styles.marquee} ${reverse ? styles.reverse : ""}`}>
      <div className={styles.track}>
        <div className={styles.group}>{group}</div>
        <div className={styles.group} aria-hidden="true">{group}</div>
      </div>
    </div>
  );
}
