import { credits } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <span className={styles.logo}>Athena</span>
          <span>© 2026 Athena Gaming Café</span>
        </div>
        <p className={styles.credits}>
          Photos:{" "}
          {credits.map(([what, who, licence, url], i) => (
            <span key={url}>
              <a href={url}>{what} — {who} ({licence})</a>
              {i < credits.length - 1 && " · "}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
