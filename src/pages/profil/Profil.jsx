import { useState } from 'react';
import Mobile from '../../components/mobile/Mobile';
import styles from './profil.module.css';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Profil() {
    const { t, i18n } = useTranslation();

    const [avatar, setAvatar] = useState(
        "https://i.pinimg.com/originals/b7/5b/29/b75b29441bbd967deda4365441497221.png"
    );
    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState(i18n.language || "uz");

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(URL.createObjectURL(file));
        }
    };

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.body.classList.toggle("dark-mode");
    };

    const handleLanguageChange = (e) => {
        const lang = e.target.value;
        setLanguage(lang);
        i18n.changeLanguage(lang);
    };

    return (
        <div className={`${styles.profil} ${darkMode ? styles.dark : ""}`}>
            <div className={`${styles.container} ${darkMode ? styles.dark : ""}`}>

                {/* Header */}
                <header className={styles.header}>
                    <Link to="/" className={styles.backBtn}>←</Link>
                    <h1 className={styles.title}>{t("my_profile")}</h1>
                </header>

                {/* Profile Card */}
                <div className={styles.profileCard}>
                    <div className={styles.avatarWrapper}>
                        <label htmlFor="avatarUpload" className={styles.avatarLabel}>
                            <img src={avatar} alt={t("upload_photo")} className={styles.avatar} />
                            <span className={styles.uploadText}>📷</span>
                        </label>
                        <input
                            type="file"
                            id="avatarUpload"
                            accept="image/*"
                            onChange={handleImageChange}
                            className={styles.fileInput}
                        />
                    </div>
                    <h2 className={styles.name}>{t("user")}</h2>
                    <p className={styles.status}>{t("premium_user")}</p>
                </div>

                {/* Menu */}
                <div className={styles.menu}>
                    <div className={styles.menuItem}>
                        🌍 {t("language")}:
                        <select
                            value={language}
                            onChange={handleLanguageChange}
                            className={styles.select}
                        >
                            <option value="uz">O‘zbekcha</option>
                            <option value="ru">Русский</option>
                            <option value="en">English</option>
                        </select>
                    </div>

                    <div className={styles.menuItem}>
                        🌓 {t("dark_mode")}
                        <label className={styles.switch}>
                            <input
                                type="checkbox"
                                checked={darkMode}
                                onChange={toggleDarkMode}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>

                    <button className={styles.menuItem}>📞 {t("support")}</button>
                    <button className={`${styles.menuItem} ${styles.logout}`}>🚪 {t("logout")}</button>
                </div>

                {/* Bottom Nav */}
                <Mobile />
            </div>
        </div>
    );
}

export default Profil;
