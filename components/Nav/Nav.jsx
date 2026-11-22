import Button from "@/components/Button/Button";
import { navLinks } from "@/lib/content";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#" className={styles.logo}>Athena</a>
        <ul className={styles.links}>
          {navLinks.map(([label, href]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <Button href="#visit" size="sm">Book a slot</Button>
      </div>
    </nav>
  );
}
