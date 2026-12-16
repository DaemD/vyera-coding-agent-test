import styles from "./Services.module.css";

type Props = { name: string; text: string; img: string; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <img src={img} alt={name} className={styles.img} />
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.text}>{text}</p>
      <a href={href}>Learn more</a>
    </article>
  );
}
