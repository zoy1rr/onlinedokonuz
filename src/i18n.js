// i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// JSON fayllarni import qilamiz
import uz from "./locales/uz/translation.json";
import ru from "./locales/ru/translation.json";
import en from "./locales/en/translation.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en },
    },
    lng: "uz", // Boshlang'ich til
    fallbackLng: "uz", // Agar til topilmasa, uz ishlatiladi
    interpolation: {
      escapeValue: false, // React uchun kerak emas
    },
  });

export default i18n;
