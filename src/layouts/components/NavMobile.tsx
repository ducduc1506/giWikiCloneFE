import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faSortDown,
  faSortUp,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

import NavMobileMenu from "./navMobileMenu/NavMobileMenu";

interface NavMobileProps {
  menu: string[];
}

export default function NavMobile({ menu }: NavMobileProps) {
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);

  const handleToggleMobileMenu = () => {
    setIsOpenMobileMenu((prev) => !prev);
  };
  return (
    <>
      <nav className="md:hidden w-full h-12 flex justify-between items-center px-2  bg-black ">
        <h1 className="uppercase text-white font-bold">Genshin impact wiki</h1>
        <div
          className="flex items-center gap-1 relative"
          onClick={handleToggleMobileMenu}
        >
          <FontAwesomeIcon
            icon={faBars}
            className="text-white font-bold text-[20px]"
          />
          {isOpenMobileMenu ? (
            <FontAwesomeIcon
              icon={faSortUp}
              className="text-gray-400 font-bold text-[18px] translate-y-[4px]"
            />
          ) : (
            <FontAwesomeIcon
              icon={faSortDown}
              className="text-gray-400 font-bold text-[18px] translate-y-[-3px]"
            />
          )}
        </div>
      </nav>
      {/* Nav Mobile Menu */}
      {isOpenMobileMenu && <NavMobileMenu menu={menu} />}
    </>
  );
}
