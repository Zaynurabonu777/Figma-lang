import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import uz from "./lang/uz.json";
import ru from "./lang/ru.json";
import en from "./lang/en.json";
import es from "./lang/es.json";
import tr from "./lang/tr.json";
import zh from "./lang/zh.json";
import ko from "./lang/ko.json";



i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
    es: {translation: es},
    tr: {translation: tr},
    zh: {translation: zh},
    ko: {translation: ko},



  },

  lng: "uz",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});
