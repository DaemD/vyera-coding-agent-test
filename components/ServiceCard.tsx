import Image, { type StaticImageData } from "next/image";
import styles from "./Services.module.css";

type Props = { name: string; text: string; img: StaticImageData; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <Image src={img} alt={name} className={styles.img} sizes="(max-width: 600px) 330px, 319px" style={{ height: "auto" }} />
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.text}>{text}</p>
      <a href={href}>Find out about security guarding</a>
    </article>
  );
}
