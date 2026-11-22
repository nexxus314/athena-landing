"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/Button/Button";
import { heroSpecs } from "@/lib/content";
import ps5 from "@/public/images/ps5.png";
import dualsense from "@/public/images/dualsense.png";
import SunsetScene from "./SunsetScene";
import styles from "./Hero.module.css";

// Scroll story: PS5 rises over the sunset → slides aside and turns → DualSense flies in
// → spec callouts → console zooms through the camera into the next section.
export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const intro = { opacity: useTransform(p, [0, 0.15], [1, 0]), y: useTransform(p, [0, 0.15], [0, -60]) };
  const title = { y: useTransform(p, [0, 0.5], ["0vh", "-18vh"]), opacity: useTransform(p, [0, 0.45, 0.8], [1, 0.35, 0]) };
  const ps5Motion = {
    x: useTransform(p, [0.08, 0.38], ["0vw", "-18vw"]),
    rotateY: useTransform(p, [0.08, 0.38], [0, -14]),
    scale: useTransform(p, [0.08, 0.38, 0.72, 0.95], [1, 0.92, 0.92, 3.2]),
    opacity: useTransform(p, [0.85, 0.97], [1, 0]),
  };
  const pad = {
    x: useTransform(p, [0.18, 0.48], ["70vw", "2vw"]),
    y: useTransform(p, [0.18, 0.48, 0.72, 0.95], ["30vh", "14vh", "14vh", "50vh"]),
    rotate: useTransform(p, [0.18, 0.48], [70, -14]),
    opacity: useTransform(p, [0.18, 0.28, 0.76, 0.88], [0, 1, 1, 0]),
  };
  const specs = { opacity: useTransform(p, [0.42, 0.55, 0.74, 0.84], [0, 1, 1, 0]), x: useTransform(p, [0.42, 0.55], [40, 0]) };
  const fadeOut = useTransform(p, [0.8, 1], [0, 1]);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.sticky}>
        <SunsetScene className={styles.scene} />

        <motion.h1 className={styles.title} style={title}>Athena</motion.h1>

        <motion.div className={styles.console} style={ps5Motion}>
          <motion.div
            className="float"
            initial={{ y: 160, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1], delay: 0.2 }}
          >
            <Image src={ps5} alt="PlayStation 5 console with DualSense controller" loading="eager" fetchPriority="high" sizes="40vh" className={styles.ps5} />
          </motion.div>
        </motion.div>

        <motion.div className={styles.pad} style={pad}>
          <Image src={dualsense} alt="" sizes="30vw" className={`float ${styles.padImg}`} />
        </motion.div>

        <motion.div className={styles.specs} style={specs}>
          <p className="script">Next-gen, every night</p>
          <h2 className={`display ${styles.specsTitle}`}>Every console.<br />One roof.</h2>
          <ul>{heroSpecs.map((s) => <li key={s}>{s}</li>)}</ul>
        </motion.div>

        <motion.div className={styles.intro} style={intro}>
          <p className="script">gaming café</p>
          <p className={styles.sub}>PS5, Xbox, Switch and racing rigs on big 4K screens. Walk in, sit down, press start.</p>
          <div className={styles.ctas}>
            <Button href="#visit">Book a slot</Button>
            <Button href="#pricing" variant="ghost">See pricing</Button>
          </div>
        </motion.div>

        <motion.div className={styles.scrollHint} style={{ opacity: intro.opacity }}>Scroll</motion.div>
        <motion.div className={styles.fade} style={{ opacity: fadeOut }} />
      </div>
    </section>
  );
}
