import React from "react";
import { IconType } from "react-icons";
import Link from "next/link";
import { useRouter } from "next/router";

type PropsType = {
  Icon: IconType;
  text: string;
  onClick?: () => void;
};

function SideBarItem({ Icon, text, onClick }: PropsType) {
  const router = useRouter();
  
  // Handle complex paths like /home/status/[id]
  const currentPath = router.asPath.split("/")[1] || "";
  const itemPath = text.toLowerCase();
  const isPageActive = currentPath === itemPath;

  return (
    <Link href={`/${itemPath}`} passHref>
      <div 
        onClick={onClick}
        className="group flex w-full items-center justify-center lg:justify-start cursor-pointer transition-all duration-200"
      >
        <div className={`
          flex items-center gap-4 rounded-full p-3 transition-all duration-300
          hover:bg-blue-50 dark:hover:bg-blue-900/20 
          ${isPageActive ? "bg-blue-50/50 dark:bg-blue-900/10" : ""}
        `}>
          <div className="relative">
            <Icon
              className={`h-7 w-7 transition-all duration-300 group-hover:scale-110
                ${isPageActive 
                  ? "text-blue-500 dark:text-blue-400 stroke-[1.5px]" 
                  : "text-gray-700 dark:text-gray-300 drop-shadow-sm"} 
              `}
            />
            {/* Subtle indicator dot for active page */}
            {isPageActive && (
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
            )}
          </div>
          
          <span
            className={`hidden lg:inline text-xl font-medium tracking-wide transition-all duration-300
              ${isPageActive 
                ? "text-blue-600 dark:text-blue-400 font-bold" 
                : "text-gray-800 dark:text-gray-200 group-hover:text-blue-500 dark:group-hover:text-blue-400"}
            `}
          >
            {text}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default SideBarItem;
