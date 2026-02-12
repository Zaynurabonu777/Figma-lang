import { useTranslation } from "react-i18next";


export default function Header() {
const languages = [
  { title: "O'zbek", code: "uz" },
  { title: "Русский", code: "ru" },
  { title: "English", code: "en" },
  { title: "Türkçe", code: "tr" },  
  { title: "中文", code: "zh" },
  { title: "Español", code: "es" },
  { title: "한국어", code: "ko" }
];


  const { i18n, t } = useTranslation();

  function handleChange(evt) {
    i18n.changeLanguage(evt.target.value);
  }
  return (
    <header className="w-full bg-black h-24 overflow-x-hidden fixed top-0 z-999">
      <div className="max-w-[1140px] mx-auto flex items-center px-10 h-full">
        <img
          src="./audiophile-logo.svg"
          alt="logo"
          className="cursor-pointer"
        />

        <nav className="flex items-center flex-1">
          <ul className="flex gap-8 m-0 p-0 list-none text-white ml-49.25 text-[13px]">
            <li>
              <a href="#">{t("header.home")}</a>
            </li>
            <li>
              <a href="#">{t("header.headphones")}</a>
            </li>
            <li>
              <a href="#">{t("header.speakers")}</a>
            </li>
            <li>
              <a href="#">{t("header.earphones")}</a>
            </li>
          </ul>

          <div className="text-white ml-auto text-[13px]">
            <select
              onChange={handleChange}
              className="uppercase rounded border-none bg-black text-white"
            >
              {languages.map(({ code, title }) => {
                return (
                  <option value={code} key={code}>
                    {title}
                  </option>
                );
              })}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
}
