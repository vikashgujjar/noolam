import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHead } from "@/components/PageHead";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "Our story", description: "NOOLAM: Kanjivaram silk from the temple looms of Kanchipuram, bordered in real zari and finished by hand." };

const STEPS = [
  ["Mulberry silk", "Silk yarn is twisted, dyed in small batches and dried in the shade so the colour stays deep."],
  ["The design", "Borders and pallus are drawn on graph paper, then punched into cards that guide the loom, thread by thread."],
  ["Korvai weaving", "Body and border are woven separately and interlocked by hand, the mark of a true Kanjivaram. A saree takes 10 to 20 days."],
  ["Finishing", "Each saree is checked under daylight, its zari tested, and finished by hand before it is folded in muslin."],
];

export default function Page() {
  return (
    <div className="page">
      <PageHead crumbs={[{ label: "Our story" }]} eyebrow="Our story" title={<>Woven slowly, <span className="grad">worn for a lifetime.</span></>} />

      <section className={styles.intro}>
        <div className={styles.arch}>
          <Image src="/images/life2.webp" alt="A Kanjivaram saree being draped" fill sizes="(max-width: 900px) 92vw, 46vw" preload />
        </div>
        <div className={styles.text}>
          <p className={styles.big}>
            NOOLAM means <em>thread</em>. Everything we make begins with one.
          </p>
          <p>We work with weaving families in and around Kanchipuram, where silk has been woven for temple ceremonies and weddings for over four hundred years. Each saree is made on a handloom by two weavers working side by side, and bordered in real zari.</p>
          <p>We started NOOLAM to bring these silks straight from the loom to the people who will wear them, without the long chain of middlemen, and to keep the craft paying fairly enough that the next generation chooses it too.</p>
          <ul className={styles.facts}>
            <li>
              <b>400+</b> years of weaving in Kanchipuram
            </li>
            <li>
              <b>10–20</b> days to weave one saree
            </li>
            <li>
              <b>2</b> weavers at every loom
            </li>
          </ul>
        </div>
      </section>

      <section className={`on-dark ${styles.steps}`}>
        <p className="eyebrow">From loom to drape</p>
        <h2 className="title">
          How a <span className="grad">Kanjivaram</span> is made.
        </h2>
        <ol>
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.promise}>
        <div className={styles.promiseImgs}>
          <Image src="/images/bridal2.webp" alt="" width={360} height={480} />
          <Image src="/images/life3.webp" alt="" width={360} height={480} />
        </div>
        <div>
          <p className="eyebrow">Our promise</p>
          <h2 className="title">
            Real silk. <span className="grad">Real zari.</span>
          </h2>
          <ul>
            <li>
              <Icon name="check" size={18} /> Every saree handwoven and checked by our team before it ships
            </li>
            <li>
              <Icon name="check" size={18} /> Zari tested for purity, never plastic or polyester
            </li>
            <li>
              <Icon name="check" size={18} /> Fair, agreed rates for every weaving family, paid on time
            </li>
            <li>
              <Icon name="check" size={18} /> 7-day returns with free pickup
            </li>
          </ul>
          <div className={styles.ctas}>
            <Link href="/shop" className="btn btn-maroon btn-sm">
              Shop the collection
              <i>
                <Icon name="right" size={17} />
              </i>
            </Link>
            <Link href="/contact" className="btn btn-plain">
              Visit the store
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
