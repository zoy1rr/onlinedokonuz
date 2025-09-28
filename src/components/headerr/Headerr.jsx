import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./headerr.module.css";
import { Link } from "react-router-dom";
Link

function Headerr() {
  const { t, i18n } = useTranslation();

  // LocalStorage dan tilni yuklash
  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  // Tilni o‘zgartirish va localStorage ga saqlash
  const changeLanguage = (e) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className={styles.topbar}>
      <div className={styles.container}>
        <div className={styles.chap_qism}>
          <span>📞 {t("support")}: </span>
          <a href="/support" className={styles.support}>
            <i className="fa-solid fa-headset"></i>
          </a>
        </div>

        <div className={styles.ong_qism}>
          <select
            className={styles.til_tanlash}
            onChange={changeLanguage}
            value={i18n.language}
          >
            <option value="uz">{t("uzbek")}</option>
            <option value="ru">{t("russian")}</option>
            <option value="en">{t("english")}</option>
          </select>

          <Link to={"/login"} className={styles.login}>
           
            {t("login")}
          
          </Link>

          <div className={styles.profil}>
            <Link to={"/profil"}>
            
              <i className="fa-solid fa-user"></i> {t("profile")}
            </Link>
          </div>

          <div>
            <button className={styles.moon_sun}>
              <i className="fa-regular fa-moon"></i>
              <i className="fa-solid fa-sun"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Headerr;
