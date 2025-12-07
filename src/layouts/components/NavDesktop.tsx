import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/Genshin-Impact-Logo.png";
import { useTranslation } from "react-i18next";

interface NavDesktopProps {
  menu: string[];
}

export default function NavDesktop({ menu }: NavDesktopProps) {
  const { t } = useTranslation();
  return (
    <nav className="hidden md:flex text-white items-center gap-2">
      <Link to="/" className="hidden md:block">
        <img
          className="invert w-[300px]"
          src={logo}
          alt="Genshin Impact Wiki"
        />{" "}
      </Link>
      <div className="flex flex-col gap-2 w-full">
        <div className="flex justify-between w-full items-center">
          {" "}
          <Link
            to="/"
            className="hover:text-gray-300 hover:underline duration-200 text-[28px] font-extrabold"
          >
            Genshin Impact Wiki
          </Link>
          <FontAwesomeIcon
            icon={faMessage}
            className="text-[28px] text-white"
          />
        </div>

        <div className="flex gap-8">
          {menu.map((item, index) => (
            <Link
              key={index}
              to={`/${item.toLowerCase()}`}
              className="uppercase text-white font-bold"
            >
              {t(item)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
