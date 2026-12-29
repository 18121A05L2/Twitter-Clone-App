import React from "react";
import { HiOutlinePhotograph } from "react-icons/hi";
import { AiOutlineFileGif } from "react-icons/ai";
import { BiPoll } from "react-icons/bi";
import { RiEmotionHappyLine } from "react-icons/ri";
import { VscCalendar } from "react-icons/vsc";
import { FiMapPin } from "react-icons/fi";

const iconClass = "w-5 h-5 text-blue-500 cursor-pointer transition-all duration-200 group-hover:scale-110";
const wrapperClass = "p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200 group";

function Icons() {
  const icons = [
    { Icon: HiOutlinePhotograph, key: "photo" },
    { Icon: AiOutlineFileGif, key: "gif" },
    { Icon: BiPoll, key: "poll" },
    { Icon: RiEmotionHappyLine, key: "emoji" },
    { Icon: VscCalendar, key: "calendar" },
    { Icon: FiMapPin, key: "pin" },
  ];

  return (
    <div className="flex items-center -ml-2">
      {icons.map(({ Icon, key }) => (
        <div key={key} className={wrapperClass}>
          <Icon className={iconClass} />
        </div>
      ))}
    </div>
  );
}

export default Icons;
