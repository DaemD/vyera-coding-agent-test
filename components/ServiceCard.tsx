import Image, { StaticImageData } from "next/image";
import styles from "./Services.module.css";

type Props = { name: string; text: string; img: StaticImageData; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <Image src={img} alt={name} sizes="(min-width: 768px) 320px, 100vw" className={styles.img} style={{ height: "auto" }} />
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.text}>{text}</p>
      <a href={href}>Read about {name.toLowerCase()}</a>
    </article>
  );
}
