import { SITE_CONFIG } from "@/data/site";
import { Arrow } from "./Arrow";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.row}>
          <a className="brand" href="#top"><img src="/images/rank-large-logo-dark.png" alt="Rank Large" width={500} height={166}/></a>
          <nav aria-label="Footer">
            {SITE_CONFIG.navItems.map(({label,href}) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a href="#book" className="pill">Book Call <Arrow/></a>
        </div>
        <div className={styles.row}>
          <span>© {new Date().getFullYear()} Rank Large</span>
          <a href="#top">Back to top <Arrow angle={-90}/></a>
        </div>
      </div>
    </footer>
  );
}
