import Image from "next/image";
import styles from "./Services.module.css";
import service1 from "@/public/services/service-1.jpg";
import service2 from "@/public/services/service-2.jpg";
import service3 from "@/public/services/service-3.jpg";

const serviceImages = {
  "/services/service-1.jpg": service1,
  "/services/service-2.jpg": service2,
  "/services/service-3.jpg": service3,
} as const;

type Props = { name: string; text: string; img: string; href: string };

export function ServiceCard({ name, text, img, href }: Props) {
  return (
    <article className={styles.card}>
      <Image
        src={serviceImages[img as keyof typeof serviceImages]}
        alt={name}
        className={styles.img}
        sizes="(max-width: 700px) 330px, 319px"
        style={{ height: "auto" }}
      />
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.text}>{text}</p>
      <a href={href}>Read about {name.toLowerCase()}</a>
    </article>
  );
}
