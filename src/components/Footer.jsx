import { useTranslation } from "react-i18next";


export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="w-full bg-black mt-40 text-white">
      <div className="max-w-[1110px] mx-auto py-16 flex justify-between">
        <div className="max-w-[540px]">
          <img
            src="./audiophile-logo.svg"
            alt="logo"
            className="cursor-pointer"
          />

          <p className="mt-9 opacity-50 text-[15px] leading-6">
            {t("footer.title")}
          </p>

          <p className="mt-14 opacity-50 text-[15px] font-bold">
            {t("footer.copyright")}
          </p>
        </div>

        <div className="flex flex-col justify-between items-end">
          <ul className="flex gap-8 uppercase tracking-[2px] text-[13px]">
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

          <div className="flex gap-4">
            <img src="./facebook.svg" alt="facebook" />
            <img src="./twitter.svg" alt="twitter" />
            <img src="./instagram.svg" alt="instagram" />
          </div>
        </div>
      </div>
    </footer>
  );
}
