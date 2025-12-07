import { Outlet } from "react-router-dom";

import Header from "@/layouts/components/Header";
import Footer from "@/layouts/components/Footer";
import NavDesktop from "@/layouts/components/NavDesktop";
import NavMobile from "@/layouts/components/NavMobile";
import HeaderMobileInContent from "./components/HeaderMobileInContent";

export default function MainLayout() {
  const menu = ["explore", "characters", "theworld", "items", "other"];

  return (
    <div className="min-h-screen flex flex-col text-gray-800">
      {/* Header */}
      <Header />

      {/* Hero và Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[url('https://laz-img-sg.alicdn.com/p/17d265ee9b3e4acaad2ab94ee5a50b3c.jpg')] bg-no-repeat bg-cover bg-bottom bg-fixed" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d1117]" />
      </div>

      {/* Main content */}
      <main className="flex-1 relative md:pt-8 w-full">
        {/* Thêm lớp đè với opacity */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>{" "}
        {/* Nội dung chính */}
        <div className="mx-auto w-full max-w-[1400px] md:px-6 lg:px-8">
          <div className="bg-transparent rounded-sm md:p-6 shadow-md min-h-[600px] md:mx-10 z-10 relative">
            <NavDesktop menu={menu} />
            <NavMobile menu={menu} />

            <div className="flex flex-col gap-4 md:gap-8 w-full md:bg-bgFrame md:border-t-[6px] border-borderHome md:rounded-md p-6 md:p-8">
              <HeaderMobileInContent />
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
