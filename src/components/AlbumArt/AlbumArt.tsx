import type { Album } from "../../data/albums";
import styles from "./AlbumArt.module.scss";

const found = import.meta.glob("../../assets/albums/*.{webp,jpg,jpeg,png}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const byslug = Object.fromEntries(
  Object.entries(found).map(([path, url]) => [path.split("/").pop()!.replace(/\.[^.]+$/, ""), url])
);

/**
 * Official artwork if a file exists for the slug, otherwise a clearly marked typographic placeholder.
 */
export function AlbumArt({ album, className, ...rest }: { album: Album; className?: string; "data-d"?: string }) {
  const src = byslug[album.slug];
  const cls = [styles.art, className].filter(Boolean).join(" ");

  if (src) {
    return (
      <div className={cls} {...rest}>
        <img src={src} alt={`${album.title} cover art`} width={1000} height={1000} loading="lazy" decoding="async" />
      </div>
    );
  }

  return (
    <div
      className={cls}
      role="img"
      aria-label={`Placeholder for the ${album.title} cover. Official artwork to be added.`}
      style={{ background: album.art.bg, color: album.art.fg }}
      {...rest}
    >
      <span className={styles.year} aria-hidden="true">{album.year}</span>
      <span className={styles.title} aria-hidden="true">{album.title}</span>
      <span className={styles.flag} aria-hidden="true">Cover art placeholder</span>
    </div>
  );
}
