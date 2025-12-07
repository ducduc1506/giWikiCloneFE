import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleUser,
  faMagnifyingGlass,
  faSortUp,
} from "@fortawesome/free-solid-svg-icons";

import LanguageButton from "@/components/languageButton/languageButton";

export default function Header() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const [openMenuUser, setOpenMenuUser] = useState(false);

  const toggleLanguage = () => {
    const newLang = currentLang === "vi" ? "en" : "vi";
    i18n.changeLanguage(newLang);
  };

  const toggleMenu = () => setOpenMenuUser((prev) => !prev);

  const loginLink = (
    <Link
      to="/login"
      className="ml-2 px-4 py-2 bg-iconNavMobile text-black font-semibold text-[14px] rounded-md hover:bg-hoverIconNavMobile transition duration-200"
    >
      <span>{t("login")}</span>
    </Link>
  );

  return (
    <header className="bg-[#1e0c1b]  shadow-sm sticky top-0 z-50">
      {/* Desktop Header */}
      <div className="hidden md:flex  h-12 px-4 justify-between items-center">
        <h1 className="text-xl font-bold text-white">Genshin Wiki</h1>
        <div className="flex gap-2 items-center">
          <input
            type="text"
            className="outline-none border-2 border-gray px-4 py-1 w-[300px] placeholder:text-gray-500 rounded-md"
            placeholder={t("search") + " ..."}
          />
          <LanguageButton onClick={toggleLanguage} currentLang={currentLang} />
          {loginLink}
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex justify-between items-center px-4 h-12">
        <h1 className="text-lg font-bold text-white">Genshin Wiki</h1>
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="text-2xl text-iconNavMobile cursor-pointer"
          />
          <LanguageButton onClick={toggleLanguage} currentLang={currentLang} />
          <FontAwesomeIcon
            icon={faCircleUser}
            className="text-4xl text-iconNavMobile cursor-pointer"
            onClick={toggleMenu}
          />
        </div>
      </div>

      {/* Mobile Slide-in Menu */}
      <div
        className={`md:hidden w-[98%] mx-auto h-16 bg-white absolute top-14 left-1/2 transform -translate-x-1/2 ${
          openMenuUser ? "block" : "hidden"
        }`}
      >
        <FontAwesomeIcon
          icon={faSortUp}
          className="absolute text-white text-3xl top-[-10px] right-4"
        />
      </div>
    </header>
  );
}
