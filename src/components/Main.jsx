import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Loader from "./Loader";


export default function Main() {
  const { t, i18n } = useTranslation();
  const [state, setState] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setLoader(true);
    fetch(`https://json-api.uz/api/project/multi-languages/${i18n.language}`)
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setState(res.data);
      })
      .finally(() => {
        setLoader(false);
      });
  }, [i18n.language]);

  if (loader) {
    return <Loader />
  }

  return state.map((el) => {
    return (
      <div className="w-full mt-40">
        <div key={el.id} className="max-w-285 mx-auto flex flex-row h-full">
          <div>
            <h2 className="font-bold text-[32px] uppercase tracking-[1.14px] leading-9">
              {t("main.first")}
            </h2>
            <p className="pt-8 whitespace-pre-line opacity-50 w-158.75">{el.features}</p>
          </div>
          <div className="pl-21.25">
            <h2 className="font-bold text-[32px] uppercase tracking-[1.14px] leading-9">
              {t("main.second")}
            </h2>

            <div className="pt-8">
              {el.includes.map((box, index) => {
                return (
                  <div key={index} className="flex gap-6">
                    <span className="font-bold text-[#D87D4A] py-2">
                      {box.quantity}
                    </span>
                    <span className="opacity-50 pl-2.5 py-2">
                      {box.item}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  });
}
