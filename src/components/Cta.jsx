import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import Loader from "./Loader";

export default function Cta() {
  const { t, i18n } = useTranslation();
  const [state, setState] = useState([]);
  const [loader, setLoader] = useState(false);
  const [counter, setCounter] = useState(1);

  const handleMinus = () => {
    if (counter > 0) setCounter(counter - 1);
  };

  const handlePlus = () => {
    if (counter < 10) setCounter(counter + 1);
  };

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
        <div key={el.id} className="max-w-285 mx-auto flex items-center h-full">
          <img src="./headphones.svg" alt="headphone" />
          <div className="pl-31 pr-41.25">
            <h1 className="uppercase tracking-[1.43px] font-bold text-[40px] leading-11 flex">
              {el.name}
            </h1>
            <p className="pt-8 opacity-50 text-[15px]">{el.description}</p>
            <p className="pt-8 font-bold text-[18px]">$ {el.price}</p>

            <div className="flex justify-between items-center">
              <div className="flex justify-between items-center mt-11.75 bg-[#F1F1F1] w-30 h-12">
                <button className="pl-3.75 opacity-25" onClick={handleMinus}>
                  -
                </button>
                <p>{counter}</p>
                <button className="pr-3.75 opacity-25" onClick={handlePlus}>
                  +
                </button>
              </div>
              <div className="mt-11.25 pr-10">
                <button type="submit" className="px-7 py-2.75 cursor-pointer bg-[#D87D4A] text-[#FFFFFF]">{t("cta.add")}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });
}
