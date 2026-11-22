"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { manifesto } from "@/lib/content";
import arcade from "@/public/images/arcade-neon.jpg";
import styles from "./Manifesto.module.css";

const words = manifesto.split(" ");

// Pinned line of text whose words light up one by one as you scroll.
export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const imgScale = useTransform(p, [0, 1], [1.25, 1]);

  return (
    <section ref={ref} className={styles.manifesto}>
      <div className={styles.sticky}>
        <motion.div className={styles.bg} style={{ scale: imgScale }}>
          <Image src={arcade} alt="" fill sizes="100vw" placeholder="blur" />
        </motion.div>
        <p className={`wrap ${styles.text}`}>
          {words.map((w, i) => {
            const start = 0.05 + (i / words.length) * 0.75;
            return (
              <Word key={i} p={p} range={[start, start + 0.75 / words.length]} hot={w.startsWith("*")}>
                {w.replace("*", "")}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}

function Word({ children, p, range, hot }) {
  const opacity = useTransform(p, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={hot ? "grad" : undefined}>
      {children}{" "}
    </motion.span>
  );
}
