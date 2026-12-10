import Image, { type StaticImageData } from "next/image";
import styles from "./Services.module.css";

type Props = { name: string; text: string; img: StaticImageData; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <Image
        src={img}
        alt={name}
        sizes="(max-width: 600px) 330px, 319px"
        className={styles.img}
        style={{ height: "auto" }}
      />
      <h3>{name}</h3>
      <p className={styles.text}>{text}</p>
      <a href={href}>Learn more</a>
    </article>
  );
}
