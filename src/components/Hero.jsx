import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <div className="w-full mt-40">
      <div className="max-w-285 mx-auto flex items-center h-full">
        <div>
          <h2 className="whitespace-pre-line leading-11 font-bold uppercase text-[40px] tracking-[1.43px]">{t("hero.title")}</h2>
          <p className="pt-8 opacity-50">{t("hero.description")}</p>
        </div>
        <img className="rounded" src="./model.svg" alt="model" />
      </div>
    </div>
  );
}
