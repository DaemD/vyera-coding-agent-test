import Link from "next/link";
import { SocialLinks } from "./SocialLinks";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.cols}>
        <div>
          <strong className={styles.brand}>Northgate Guarding</strong>
          <p className={styles.tagline}>Keeping London safe since 2012</p>
        </div>
        <div>
          <h3 className={styles.heading}>Services</h3>
          <Link href="/security-guarding">Manned guarding</Link>
          <Link href="/security-guarding">Mobile patrols</Link>
          <Link href="/security-guarding">Key holding</Link>
        </div>
        <div>
          <h3 className={styles.heading}>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
        </div>
        <div>
          <h3 className={styles.heading}>Contact</h3>
          <p className={styles.small}>14 Example Street, London EC1A 1AA</p>
          <p className={styles.small}>Tel 020 7946 0000</p>
          <SocialLinks className={styles.social} />
        </div>
      </div>
      <p className={styles.legal}>Northgate Guarding Ltd. Registered in England. SIA approved contractor.</p>
    </footer>
  );
}
