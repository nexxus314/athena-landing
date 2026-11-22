import Image from "next/image";
import Button from "@/components/Button/Button";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/content";
import storefront from "@/public/images/ps5-night.jpg";
import styles from "./Visit.module.css";

export default function Visit() {
  return (
    <section id="visit" className={styles.visit}>
      <Image src={storefront} alt="" fill sizes="100vw" placeholder="blur" className={styles.bg} />
      <div className="wrap">
        <Reveal className={styles.card}>
          <p className="eyebrow">Visit us</p>
          <h2 className="display">Come play.</h2>
          <table className={styles.hours}>
            <tbody>
              {contact.hours.map(([days, time]) => (
                <tr key={days}><td>{days}</td><td>{time}</td></tr>
              ))}
            </tbody>
          </table>
          <p className={styles.line}>{contact.address}</p>
          <p className={styles.line}><a href={contact.phoneHref}>{contact.phone}</a></p>
          <div className={styles.ctas}>
            <Button href={contact.whatsapp}>Book on WhatsApp</Button>
            <Button href={contact.maps} variant="ghost">Directions</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
