import Image, { type StaticImageData } from "next/image";
import styles from "./Services.module.css";

type Props = { name: string; text: string; img: StaticImageData; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <Image src={img} alt={name} className={styles.img} style={{ height: "auto" }} sizes="(max-width: 700px) 330px, 319px" />
      <h4>{name}</h4>
      <p className={styles.text}>{text}</p>
      <a href={href}>Learn more</a>
    </article>
  );
}
