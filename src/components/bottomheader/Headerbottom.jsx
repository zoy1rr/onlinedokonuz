import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./headerbottom.module.css";

function Headerbottom() {
  const { t } = useTranslation();

  return (
    <div className={styles.headerbottom}>
      <header>
        <Link to="/">{t("home")}</Link>
        <Link to="/catalog">{t("catalog")}</Link>
        <Link to="/products">{t("products")}</Link>
      </header>
    </div>
  );
}

export default Headerbottom;
