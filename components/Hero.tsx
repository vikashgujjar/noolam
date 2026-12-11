import Image from "next/image";
import styles from "./Hero.module.css";
import { Icon } from "./Icons";

export function Hero() {
  return (
    <section id="home" className={styles.hero} data-scroll>
      <Image
        src="/images/hero.webp"
        alt="A grand saree showroom: mannequins in Kanjivaram silk between carved wooden shelves stacked with folded sarees"
        fill
        preload
        quality={88}
        sizes="(max-aspect-ratio: 2/1) 240vh, 100vw"
        className={styles.photo}
      />
      <div className={styles.copy}>
        <p className={styles.pill}>Kanchipuram · Pure Zari · Handwoven Silk</p>
        <h1>Woven for the Divine.</h1>
        <p className={styles.line}>
          NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in heritage colours, bordered in real zari and finished by
          hand.
        </p>
        <div className={styles.actions}>
          <a href="#look" className="btn btn-maroon">
            Try the Look
            <i>
              <Icon name="upRight" size={18} />
            </i>
          </a>
          <a href="#rack" className="btn btn-white">
            Browse the Rack
            <i>
              <Icon name="upRight" size={18} />
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}
