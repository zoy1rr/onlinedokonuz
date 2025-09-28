import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
import styles from "./register.module.css";

const API_URL = "https://68a1b26f6f8c17b8f5da7d81.mockapi.io/json";

function Register() {
    const { t } = useTranslation(); // umumiy json ichidan ishlatyapmiz
    const navigate = useNavigate();
    const [form, setForm] = useState({
        Ism: "",
        Raqam: "",
        Gmail: "",
        Parol: "",
        tekshirParol: ""
    });
    const [loading, setLoading] = useState(false);

    // inputlarni boshqarish
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (form.Parol !== form.tekshirParol) {
            toast.error(t("errorPasswordMismatch"));
            setLoading(false);
            return;
        }

        try {
            // mavjud userlarni olish
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error(t("fetchError"));
            const users = await res.json();

            // email yoki raqam allaqachon mavjudmi tekshirish
            const exists = users.find(
                (u) => u.Gmail === form.Gmail || u.Raqam === form.Raqam
            );
            if (exists) {
                toast.error(t("errorExists"));
                setLoading(false);
                return;
            }

            // yangi user qo‘shish
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            toast.success(t("successRegister"));
            setTimeout(() => navigate("/login"), 1500);
        } catch (err) {
            console.error(err);
            toast.error(t("errorGeneral"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.wrapper}>
            <ToastContainer
                position="top-right"
                autoClose={2500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
            />

            <div className={styles.formContainer}>
                <h2 className={styles.title}>{t("title")}</h2>

                <form onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            id="name"
                            name="Ism"
                            value={form.Ism}
                            onChange={handleChange}
                            required
                            placeholder={t("name")}
                        />
                        <label htmlFor="name">{t("name")}</label>
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            type="tel"
                            id="phone"
                            name="Raqam"
                            value={form.Raqam}
                            onChange={handleChange}
                            required
                            placeholder={t("phone")}
                        />
                        <label htmlFor="phone">{t("phone")}</label>
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            type="email"
                            id="email"
                            name="Gmail"
                            value={form.Gmail}
                            onChange={handleChange}
                            required
                            placeholder={t("emailPlaceholder")}
                        />
                        <label htmlFor="email">{t("email")}</label>
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            type="password"
                            id="password"
                            name="Parol"
                            value={form.Parol}
                            onChange={handleChange}
                            required
                            placeholder={t("passwordPlaceholder")}
                        />
                        <label htmlFor="password">{t("password")}</label>
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            type="password"
                            id="repeatPassword"
                            name="tekshirParol"
                            value={form.tekshirParol}
                            onChange={handleChange}
                            required
                            placeholder={t("repeatPassword")}
                        />
                        <label htmlFor="repeatPassword">{t("repeatPassword")}</label>
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={loading}>
                        {loading ? t("loading") : t("registerBtn")}
                    </button>
                </form>

                <p className={styles.switchText}>
                    {t("haveAccount")}{" "}
                    <Link to="/login" className={styles.switchLink}>
                        {t("loginLink")}
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
