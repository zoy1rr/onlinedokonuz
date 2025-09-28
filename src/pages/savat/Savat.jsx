import React, { useEffect, useState } from "react";
import styles from "./savat.module.css";
import { FaTrashAlt, FaHome, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];
export const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));

function Savat() {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());

    const handleStorage = (e) => {
      if (e.key === "cart_updated") {
        setCart(getCart());
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    saveCart(newCart);
  };

  const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <Link to="/" className={styles.homeLink}>
            <FaHome className={styles.icon} /> {t("home")}
          </Link>
        </div>
        <div className={styles.cartTitle}>
          <FaShoppingCart /> {t("cart")}
        </div>
      </header>

      <div className={styles.cart}>
        {cart.length === 0 ? (
          <p className={styles.empty}>{t("cart_empty")}</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} className={styles.cartItem}>
              <img src={item.img} alt={item.name} className={styles.cartImg} />
              <div className={styles.cartDetails}>
                <h4>{item.name}</h4>
                <p>{t("color")}: {item.color}</p>
                <p>{t("size")}: {item.size}</p>
                <p className={styles.price}>
                  {t("price_currency", { price: item.price })}
                </p>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => removeItem(index)}
              >
                <FaTrashAlt />
              </button>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className={styles.totalBox}>
          <p>
            {t("total")}: <span>{total.toLocaleString()} so‘m</span>
          </p>
          <div className={styles.actions}>
            <button
              className={styles.clearBtn}
              onClick={() => {
                setCart([]);
                saveCart([]);
              }}
            >
              {t("clear_cart")}
            </button>
            <Link to="/zakaz" className={styles.checkoutBtn}>
              {t("checkout")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Savat;
