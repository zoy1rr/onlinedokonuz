import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useTranslation } from "react-i18next";
import "react-toastify/dist/ReactToastify.css";
import styles from "./login.module.css";
import Mobile from "../../components/mobile/Mobile";

function Login() {
  const { t } = useTranslation();
  const [showPwd, setShowPwd] = useState(false);
  const [users, setUsers] = useState([]);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // Foydalanuvchilarni olish
  useEffect(() => {
    fetch("https://68a1b26f6f8c17b8f5da7d81.mockapi.io/json")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(() => {
        toast.error(t("fetchError"));
      });
  }, [t]);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = loginData.email.trim();
    const pass = loginData.password;

    if (!email || !pass) {
      toast.error(t("fillAll"));
      return;
    }

    const foundUser = users.find(
      (u) =>
        u.email?.toLowerCase() === email.toLowerCase() &&
        u.password === pass
    );

    if (foundUser) {
      toast.success(t("loginSuccess"));
      localStorage.setItem("user", JSON.stringify(foundUser));
      setTimeout(() => navigate("/"), 1200);
    } else {
      toast.error(t("loginError"));
    }
  };

  return (
    <div className={styles.konteyner}>
      <div className={styles.karta}>
        <h1 className={styles.sarlavha}>{t("loginTitle")}</h1>
        <p className={styles.tagline}>{t("loginTagline")}</p>

        <form className={styles.forma} onSubmit={handleSubmit}>
          {/* Email */}
          <div className={styles.maydon}>
            <label className={styles.yorliq} htmlFor="email">
              {t("email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder={t("emailPlaceholder")}
              className={styles.kiritish}
              value={loginData.email}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          {/* Parol */}
          <div className={styles.maydon}>
            <label className={styles.yorliq} htmlFor="password">
              {t("password")}
            </label>
            <div className={styles.parolQuti}>
              <input
                id="password"
                name="password"
                type={showPwd ? "text" : "password"}
                placeholder={t("passwordPlaceholder")}
                className={styles.kiritish}
                value={loginData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className={styles.parolToggle}
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? t("hidePassword") : t("showPassword")}
              >
                {showPwd ? (
                  <i className="fa-solid fa-eye-slash"></i>
                ) : (
                  <i className="fa-solid fa-eye"></i>
                )}
              </button>
            </div>
          </div>

          {/* Pastki qator */}
          <div className={styles.pastkiQator}>
            <label className={styles.eslabQol}>
              <input type="checkbox" className={styles.aaa} /> {t("rememberMe")}
            </label>
            <Link to="/forgot-password" className={styles.unutdingmi}>
              {t("forgotPassword")}
            </Link>
          </div>

          <button className={styles.tugma} type="submit">
            {t("loginBtn")}
          </button>
        </form>

        {/* Ajratkich */}
        <div className={styles.ajratkich}>
          <span></span>
          <p>{t("or")}</p>
          <span></span>
        </div>

        {/* Ijtimoiy kirish */}
        <div className={styles.sociallar}>
          <button className={styles.social}>
            <span className={styles.socialIkon}>G</span> {t("googleLogin")}
          </button>
          <button className={styles.social}>
            <span className={styles.socialIkon}></span> {t("appleLogin")}
          </button>
        </div>

        <p className={styles.pastMatn}>
          {t("noAccount")}{" "}
          <Link to="/register" className={styles.royxatdan}>
            {t("register")}
          </Link>
        </p>
      </div>

      <Mobile />

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default Login;
