import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./header.module.css";

function Header() {
  const [query, setQuery] = useState("");
  const { t } = useTranslation();

  // Input yozilganda darhol saqlaymiz
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    localStorage.setItem("searchQuery", value); // Home.jsx o‘qiydi
    window.dispatchEvent(new Event("storage")); // Home.jsx qayta yuklanmasdan eshitadi
  };

  return (
    <header className={styles.sarlavha}>
      <div className={styles.container}>
        <div className={styles.belgi}>
          <Link to="/">
            <img src="./nextbuy.png" alt="Logo" />
          </Link>
        </div>

        <div className={styles.ong}>
          <div className={styles.qidiruv}>
            <FaSearch className={styles.icon} />
            <input
              type="text"
              placeholder={t("search_placeholder")}
              value={query}
              onChange={handleChange}
            />
          </div>

          <Link to="/like" className={styles.like}>
            <i className="fa-regular fa-heart" id={styles.like}></i>
          </Link>
          <Link to="/savat" className={styles.like} id={styles.savat}>
            <i className="fa-solid fa-cart-shopping"></i>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
