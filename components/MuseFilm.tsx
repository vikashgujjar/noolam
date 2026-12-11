"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { filmColumns } from "@/lib/data";
import { useInView } from "@/lib/useInView";
import { Icon } from "./Icons";
import styles from "./MuseFilm.module.css";

function Column({ images, down }: { images: string[]; down?: boolean }) {
  return (
    <div className={styles.column} data-down={down} aria-hidden="true">
      <div>
        {[...images, ...images].map((src, i) => (
          <Image key={i} src={src} alt="" width={500} height={670} sizes="260px" />
        ))}
      </div>
    </div>
  );
}

export function MuseFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const inView = useInView(video, 0.3);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {}); // Autoplay can be refused; the poster stays up.
    else v.pause();
  }, [inView]);

  return (
    <section id="muse" className={styles.section} data-scroll>
      <Column images={filmColumns[0]} />
      <div className={styles.centre}>
        <p className={`eyebrow ${styles.eyebrow}`} data-reveal>The Muse Film</p>
        <h2 className="title" data-reveal="title">
          Feel the <span className="grad">drape</span>
        </h2>
        <div className={styles.frame}>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <div className={styles.screen}>
            <video
              ref={video}
              src="/video/film.mp4"
              poster="/images/film.webp"
              muted={muted}
              loop
              playsInline
              preload="none"
              aria-label="The Muse Film: a slow journey through NOOLAM silks"
            />
            <button type="button" className={styles.sound} data-on={!muted} aria-pressed={!muted} onClick={() => setMuted((m) => !m)}>
              <span aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
              </span>
              Sound {muted ? "off" : "on"}
            </button>
          </div>
        </div>
        <a href="#rack" className="btn btn-maroon">
          Purchase the Collection
          <i>
            <Icon name="upRight" size={18} />
          </i>
        </a>
      </div>
      <Column images={filmColumns[1]} down />
    </section>
  );
}
