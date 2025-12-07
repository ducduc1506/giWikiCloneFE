import { Link } from "react-router-dom";

interface MobileMenuProps {
  menu: string[];
}

export default function NavMobileMenu({ menu }: MobileMenuProps) {
  return (
    <div className="md:hidden flex flex-col absolute top-12 left-1/2 -translate-x-1/2 w-[98%] bg-gray-950 text-white border border-gray-500 p-2 z-10">
      {menu.map((item, index) => (
        <Link
          key={index}
          to={`/${item.toLowerCase()}`}
          className="uppercase text-white font-bold py-2 px-4 hover:bg-gray-800 rounded-md"
        >
          {item}
        </Link>
      ))}
    </div>
  );
}
