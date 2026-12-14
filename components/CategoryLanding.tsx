import Image from "next/image";
import Link from "next/link";
import { categories, type CategorySlug } from "@/lib/catalog";
import type { CategoryContent } from "@/lib/categoryContent";
import { rupees } from "@/lib/money";
import { Icon } from "./Icons";
import styles from "./CategoryLanding.module.css";

const isCutout = (src: string) => /\/(rack|piece)-/.test(src);

/** Maroon hero: the category's story on the left, its photograph in a temple arch on the right. */
export function CategoryHero({ name, content: c, count, from, crumbs }: { name: string; content: CategoryContent; count: number; from: number; crumbs: { label: string; href?: string }[] }) {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            <li>
              <Link href="/">Home</Link>
            </li>
            {crumbs.map((cr) => (
              <li key={cr.label}>{cr.href ? <Link href={cr.href}>{cr.label}</Link> : <span aria-current="page">{cr.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow">{name === "All" ? "The NOOLAM collection" : "Shop by category"}</p>
        <h1>
          {c.headline[0]} <span className="grad">{c.headline[1]}</span>
        </h1>
        <p className={styles.story}>{c.story}</p>
        <dl className={styles.stats}>
          <div>
            <dt>Pieces</dt>
            <dd>{count}</dd>
          </div>
          <div>
            <dt>From</dt>
            <dd>{rupees(from)}</dd>
          </div>
          <div>
            <dt>Returns</dt>
            <dd>7 days</dd>
          </div>
        </dl>
        <div className={styles.ctas}>
          <a href="#collection" className="btn btn-white btn-sm">
            Shop the collection
            <i>
              <Icon name="right" size={17} style={{ rotate: "90deg" }} />
            </i>
          </a>
          <a href="#story" className={styles.ghost}>
            The story
          </a>
        </div>
      </div>
      <div className={styles.visual}>
        <span className={styles.ring} aria-hidden="true" />
        <div className={styles.photo}>
          <Image src={c.hero} alt="" fill sizes="(max-width: 900px) 92vw, 44vw" preload />
        </div>
        <ul className={styles.notes}>
          {c.highlights.map(([t, d]) => (
            <li key={t}>
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Category links as small temple arches. */
export function CategoryArches({ current }: { current?: CategorySlug }) {
  return (
    <nav className={styles.arches} aria-label="Categories">
      <ul>
        <li>
          <Link href="/shop" aria-current={!current ? "page" : undefined}>
            <span className={styles.arch} data-cutout="false">
              <Image src="/images/hero.webp" alt="" width={160} height={200} sizes="96px" />
            </span>
            All silks
          </Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/shop/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}>
              <span className={styles.arch} data-cutout={isCutout(c.img)}>
                <Image src={c.img} alt="" width={160} height={200} sizes="96px" />
              </span>
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The long read, FAQs and other categories under the grid. */
export function CategoryStory({ content: c, current }: { content: CategoryContent; current?: CategorySlug }) {
  const others = categories.filter((x) => x.slug !== current).slice(0, 4);
  return (
    <>
      <section id="story" className={styles.storyWrap}>
        <div className={styles.about}>
          <p className="eyebrow">The story</p>
          <h2 className="title">{c.about.title}</h2>
          {c.about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <ol className={styles.steps}>
            {c.highlights.map(([t, d], i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{t}</b>
                <small>{d}</small>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="eyebrow">Good to know</p>
          <div className="faq-group">
            {c.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <div>{a}</div>
              </details>
            ))}
          </div>
          <p className={styles.more}>
            More answers in our{" "}
            <Link href="/faq" className="link">
              FAQ
            </Link>{" "}
            and{" "}
            <Link href="/size-guide" className="link">
              size guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={styles.explore}>
        <header className="page-head">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
              More from <span className="grad grad-deep">the loom.</span>
            </h2>
          </div>
          <Link href="/shop" className="link">
            Shop everything
          </Link>
        </header>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/shop/${o.slug}`}>
                <span className={styles.exploreImg} data-cutout={isCutout(o.img)}>
                  <Image src={o.img} alt="" fill sizes="(max-width: 700px) 46vw, 25vw" />
                </span>
                <b>{o.name}</b>
                <small>{o.blurb}</small>
                <em>
                  Explore <Icon name="right" size={15} />
                </em>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
