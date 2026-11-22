import Button from "@/components/Button/Button";
import Reveal from "@/components/Reveal";
import { plans } from "@/lib/content";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Pricing</p>
          <h2 className="display">Pay by the hour.<br /><span className="grad">Stay till sunrise.</span></h2>
        </Reveal>
        <div className={styles.plans}>
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.12} className={`${styles.plan} ${plan.hot ? styles.hot : ""}`}>
              {plan.hot && <span className={styles.badge}>Most popular</span>}
              <h3 className={styles.name}>{plan.name}</h3>
              <p className={styles.price}>{plan.price}<small>{plan.unit}</small></p>
              <ul className={styles.perks}>{plan.perks.map((perk) => <li key={perk}>{perk}</li>)}</ul>
              <Button href="#visit" variant={plan.hot ? "primary" : "ghost"}>Book now</Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
