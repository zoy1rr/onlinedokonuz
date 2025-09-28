import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Card from "../card/Card";
import Mobile from "../../components/mobile/Mobile";
import styles from "./like.module.css";

function Like() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [likedProducts, setLikedProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const liked = JSON.parse(localStorage.getItem("likedProducts")) || [];
    setLikedProducts(liked);
    setFilteredProducts(liked);
  }, []);

  useEffect(() => {
    const filtered = likedProducts.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [search, likedProducts]);

  return (
    <div>
      {/* Header */}
      <header className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>
        <h1 className={styles.title}>{t("liked_products")}</h1>
        <input
          type="text"
          className={styles.searchInput}
          placeholder={t("search_products")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      {/* Mahsulotlar */}
      <div className={styles.container}>
        {filteredProducts.length === 0 ? (
          <p className={styles.emptyMessage}>
            {t("no_liked_products")}
          </p>
        ) : (
          <div className={styles.box}>
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mobile nav */}
      <Mobile className={styles.mobile} />
    </div>
  );
}

export default Like;
