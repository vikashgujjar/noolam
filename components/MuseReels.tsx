"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { reels } from "@/lib/data";
import type { Reel } from "@/lib/data";
import { through, useCarousel } from "@/lib/useCarousel";
import { useInView } from "@/lib/useInView";
import { Icon } from "./Icons";
import styles from "./MuseReels.module.css";

// The five reels repeat so the arc always runs past both edges of the screen.
const cards = [0, 1, 2].flatMap((set) => reels.map((reel) => ({ reel, key: `${set}-${reel.no}` })));
const START = reels.length + 3;

const clock = (s: number) => `0:${String(s).padStart(2, "0")}`;

/** Reels stand on a 3D arc: the centre faces forward, the sides turn and recede. */
function place(el: HTMLElement, d: number) {
  const side = Math.sign(d);
  const x = side * el.offsetWidth * through([0, 1.1, 2.1, 2.93, 3.55, 4.03, 4.42, 4.75], d);
  const turn = side * through([0, 13, 30, 46, 58, 65, 70, 74], d);
  const scale = through([1, 0.955, 0.88, 0.8, 0.72, 0.66, 0.6, 0.55], d);
  el.style.transform = `translateX(-50%) translateX(${x}px) perspective(1100px) rotateY(${turn}deg) scale(${scale})`;
  el.style.zIndex = String(20 - Math.round(Math.abs(d)));
  el.style.visibility = Math.abs(d) > 7 ? "hidden" : "visible";
}

function CentreVideo({ reel, playing, onEnded }: { reel: Reel; playing: boolean; onEnded: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!playing) return v.pause();
    v.play().catch(() => {}); // Autoplay can be refused; the poster stays up.
    let raf = requestAnimationFrame(function tick() {
      if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <>
      <video ref={video} src={reel.video} muted playsInline preload="auto" onEnded={onEnded} />
      <span className={styles.progress}>
        <i ref={bar} />
      </span>
    </>
  );
}

export function MuseReels() {
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const inView = useInView(section);
  const [playing, setPlaying] = useState(true);
  const [full, setFull] = useState<Reel | null>(null);
  const { index, stageProps, slideRef, next, prev, goTo } = useCarousel({ count: cards.length, start: START, pxPerSlide: 250, place });

  useEffect(() => {
    if (full) dialog.current?.showModal();
  }, [full]);

  return (
    <section id="reels" ref={section} className={styles.section}>
      <header className={styles.head}>
        <div>
          <p className="eyebrow" data-reveal>The Muse Reels</p>
          <h2 className="title" data-reveal="title">
            Silk, <span className="grad grad-back">in motion.</span>
          </h2>
        </div>
        <div className={styles.side} data-reveal>
          <p>
            Five drapes filmed the way they are lived in: lamp rooms, temple lanes, a morning by the sea. Tap the centre reel to watch it
            full screen, with sound.
          </p>
          <div className={styles.controls}>
            <button type="button" className="round" aria-label="Previous reel" onClick={prev}>
              <Icon name="chevronLeft" size={22} />
            </button>
            <button
              type="button"
              className={`round ${styles.pause}`}
              aria-label={playing ? "Pause reels" : "Play reels"}
              onClick={() => setPlaying((p) => !p)}
            >
              <Icon name={playing ? "pause" : "play"} size={20} />
            </button>
            <button type="button" className="round" aria-label="Next reel" onClick={next}>
              <Icon name="chevronRight" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div className={styles.stage} {...stageProps}>
        {cards.map(({ reel, key }, i) => {
          const centre = i === index;
          return (
            <button
              key={key}
              type="button"
              ref={slideRef(i)}
              className={styles.card}
              data-centre={centre}
              tabIndex={centre ? 0 : -1}
              aria-label={centre ? `Watch ${reel.title} full screen with sound` : `Show reel ${reel.no}, ${reel.title}`}
              onClick={() => (centre ? setFull(reel) : goTo(i))}
            >
              <Image src={reel.poster} alt="" width={720} height={1280} sizes="300px" draggable={false} />
              {centre && inView && <CentreVideo reel={reel} playing={playing && !full} onEnded={next} />}
              <span className={styles.top}>
                <span>
                  <i /> Reel {reel.no}
                </span>
                <span>{clock(reel.seconds)}</span>
              </span>
              <span className={styles.play}>
                <Icon name="play" size={26} strokeWidth={0} />
              </span>
              <span className={styles.text}>
                <small>{reel.fabric}</small>
                <b>{reel.title}</b>
                <span>{reel.place}</span>
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={full ? `${full.title} reel` : undefined}
        onClose={() => setFull(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {full && (
          <>
            <video src={full.video} poster={full.poster} autoPlay controls playsInline loop />
            <button type="button" className="round" aria-label="Close reel" onClick={() => dialog.current?.close()}>
              <Icon name="close" />
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}
