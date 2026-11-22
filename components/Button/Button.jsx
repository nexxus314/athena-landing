import styles from "./Button.module.css";

// Pill link-button: label rolls up on hover, arrow exits top-right while a fresh one slides in.
export default function Button({ href, children, variant = "primary", size, ...rest }) {
  const className = [styles.button, styles[variant], size === "sm" && styles.sm].filter(Boolean).join(" ");
  return (
    <a href={href} className={className} {...rest}>
      <span className={styles.label} data-text={children}>
        <span>{children}</span>
      </span>
      <span className={styles.icon} aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
