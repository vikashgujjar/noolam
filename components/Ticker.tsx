import styles from "./Ticker.module.css";

const items = [
  ["Try the Look", "Eight Kanjivaram looks, styled head to toe"],
  ["Pure Zari", "Silver-core zari woven into every temple border"],
  ["The Rack", "Browse the full rail of silks"],
  ["Bridal", "Heirloom bridal silks for the day that matters"],
  ["The Looms", "Handwoven in Kanchipuram, one saree at a time"],
];

export function Ticker() {
  return (
    <div className={styles.ticker} data-ticker>
      <svg className={styles.wave} viewBox="0 0 1600 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 8C260 14 420 10 700 5S1250 2 1600 9V14H0Z" fill="currentColor" />
      </svg>
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {items.map(([name, line]) => (
              <li key={name}>
                <i aria-hidden="true" />
                <b>{name}</b> {line}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
