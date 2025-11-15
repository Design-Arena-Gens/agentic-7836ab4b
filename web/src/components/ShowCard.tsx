import Image from "next/image";
import type { Show } from "@/data/content";
import styles from "./show-card.module.css";

type Props = {
  show: Show;
  layout?: "grid" | "rail";
};

export function ShowCard({ show, layout = "grid" }: Props) {
  return (
    <article className={styles.card} data-layout={layout}>
      <div className={styles.media}>
        <Image
          src={layout === "rail" ? show.backdrop : show.poster}
          alt={show.title}
          fill
          sizes={layout === "rail" ? "(max-width: 900px) 60vw, 320px" : "200px"}
          className={styles.image}
          priority={show.id === "aurora-station"}
        />
        <div className={styles.badge}>{show.category}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{show.title}</h3>
        <p className={styles.meta}>
          <span>{show.year}</span>
          <span>{show.rating}</span>
          <span>{show.duration}</span>
        </p>
        <p className={styles.tagline}>{show.tagline}</p>
      </div>
    </article>
  );
}
