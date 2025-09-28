import { useTranslation } from "react-i18next";
import styles from "./footer.module.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo va ta’rif */}
        <div className={styles.section}>
          <h2 className={styles.logo}>NextBuy</h2>
          <p className={styles.text}>{t("footer_desc")}</p>
        </div>

        {/* Havolalar */}
        <div className={styles.section}>
          <h3 className={styles.heading}>{t("links")}</h3>
          <ul className={styles.list}>
            <li><a href="/">{t("home")}</a></li>
            <li><a href="/biz">{t("about")}</a></li>
            <li><a href="/contact">{t("contact")}</a></li>
            <li><a href="/shop">{t("shop")}</a></li>
          </ul>
        </div>

        {/* Kontaktlar */}
        <div className={styles.section}>
          <h3 className={styles.heading}>{t("contact_title")}</h3>
          <p>📞 +998 95 636 12 48</p>
          <p>✉️ zoyir9500@gmail.com</p>
          <div className={styles.socials}>
            <a href="https://t.me/Z_ruziqulovv" className={styles.social}>🌐</a>
            <a href="#" className={styles.social}>🐦</a>
            <a href="#" className={styles.social}>📸</a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} NextBuy. {t("rights")}</p>
      </div>
    </footer>
  );
}

export default Footer;
