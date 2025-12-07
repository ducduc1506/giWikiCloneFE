import { useTranslation } from "react-i18next";

export default function HeaderMobileInContent() {
  const { t } = useTranslation();
  const headerMobile = [
    { title: "pages", value: "31K" },
    { title: "photos", value: "248K" },
    { title: "videos", value: "5K" },
    { title: "discussions", value: "126K" },
  ];
  return (
    <div className="md:hidden w-full bg-transparent p-2 flex gap-8 items-center justify-center border-t border-gray-400">
      {headerMobile.map((item, index) => (
        <div key={index} className="flex flex-col justify-center items-center">
          <p className="text-[12px] text-white uppercase">
            {t(`statistical.${item.title}`)}
          </p>
          <p className="text-[20px] text-white">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
