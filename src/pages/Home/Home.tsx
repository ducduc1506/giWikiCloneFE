import Frame from "@/components/frame/Frame";
import Intro from "./components/intro/Intro";

import TitleContent from "@/components/titleContent/TitleContent";
import { useTranslation } from "react-i18next";
import FeaturedContent from "./components/featuredContent/FeaturedContent";
import DailyReset from "./components/dailyReset/DailyReset";
import WeeklyReset from "./components/weeklyReset/WeeklyReset";

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <TitleContent title={t("home")} />
      {/* Content */}
      <div className="md:flex md:gap-4 w-full">
        {/* Left Side */}
        <div className="w-full md:w-[75%] flex flex-col gap-4">
          {/* Intro */}
          <Frame title="Welcome To Genshin Impact Wiki">
            <Intro />
          </Frame>
          {/* Version Highlight */}
          <Frame title="Version 5.6 Highlights">
            <FeaturedContent
              className="w-[47%] md:w-[20%] lg:w-[18%] flex flex-col justify-center items-center gap-2"
              image={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDiPBJ3HA1G08VcUzx72dk4QkTbfLEt-aEOg&s"
              }
              widthImage="150px"
              heightImage="150px"
              title="Escofier"
              description="5 start character"
            />
          </Frame>
          {/* Current Whises */}
          <Frame title="Current Wishes">
            <FeaturedContent
              className="w-[47%] md:w-[30%] flex flex-col justify-center items-center gap-2"
              image="https://cdn.gameexp.com/folder/1713838175667APZCatMSvT.jpg"
              heightImage="117px"
              widthImage="225px"
              title="Arlecchino"
              description="5 start character"
            />
          </Frame>
          {/* Current Events */}\
          <Frame title="Current Events">
            <FeaturedContent
              className="w-[47%] md:w-[30%] flex flex-col justify-center items-center gap-2"
              image="https://oyster.ignimgs.com/mediawiki/apis.ign.com/genshin-impact/7/74/Lantern_Rite_Version_3.4.png"
              heightImage="117px"
              widthImage="225px"
              title="New event"
              description="Event description"
            />
          </Frame>
          {/* Characters List */}
          <Frame title="Characters List"></Frame>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex w-[25%] flex-col gap-4">
          <Frame title="Daily Reset">
            <DailyReset />{" "}
          </Frame>
          <Frame title="Weekly Reset">
            <WeeklyReset />
          </Frame>
        </div>
      </div>
    </>
  );
}
