"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/Button/Button";
import { lineup } from "@/lib/content";
import styles from "./Lineup.module.css";

const SCROLL_PER_PANEL = 70; // vh of vertical scroll per horizontal panel

// Vertical scroll drives a horizontal track; each item tilts as it passes centre.
export default function Lineup() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["0vw", `-${(lineup.length - 1) * 100}vw`]);

  return (
    <section id="setups" ref={ref} style={{ height: `${100 + (lineup.length - 1) * SCROLL_PER_PANEL}vh` }}>
      <div className={styles.sticky}>
        <div className={`wrap ${styles.head}`}>
          <p className="eyebrow">The lineup</p>
          <motion.div className={styles.progress} style={{ scaleX: p }} />
        </div>
        <motion.div className={styles.track} style={{ x }}>
          {lineup.map((item, i) => <Panel key={item.name} item={item} i={i} p={p} />)}
        </motion.div>
      </div>
    </section>
  );
}

function Panel({ item, i, p }) {
  const center = i / (lineup.length - 1);
  const range = [center - 0.35, center, center + 0.35];
  const art = {
    rotate: useTransform(p, range, [14, 0, -14]),
    y: useTransform(p, range, [60, 0, -60]),
    scale: useTransform(p, range, [0.85, 1, 0.85]),
  };

  return (
    <article className={styles.panel}>
      <div>
        <span className={styles.num}>0{i + 1}</span>
        <p className="script">{item.tag}</p>
        <h3 className={`grad ${styles.name}`}>{item.name}</h3>
        <p className={styles.text}>{item.text}</p>
        <p className={styles.count}>{item.count}</p>
        <Button href="#visit" variant="ghost">Book this setup</Button>
      </div>
      <div className={styles.art} style={{ "--glow": item.glow }}>
        <motion.div className={item.photo ? styles.photo : styles.cutout} style={art}>
          <Image src={item.img} alt={item.name} sizes="(max-width: 800px) 80vw, 45vw" />
        </motion.div>
      </div>
    </article>
  );
}
