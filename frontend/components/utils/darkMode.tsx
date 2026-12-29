import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../Redux/app/store";
import { toggleDarkMode } from "../../Redux/features/GlobalSlice";
import { IoMoonSharp } from "react-icons/io5";
import { RiSunFill } from "react-icons/ri";

function DarkMode({ className }: { className?: string }) {
  const { isDarkMode } = useSelector((state: RootState) => state.global);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleDarkMode = () => {
    dispatch(toggleDarkMode());
  };

  return (
    <div className={`${className} flex items-center`}>
      <button
        onClick={handleDarkMode}
        className="group relative flex items-center h-9 w-16 rounded-full p-1 
                 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700
                 shadow-inner transition-all duration-500 ease-in-out hover:border-blue-400 dark:hover:border-blue-500
                 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        aria-label="Toggle Dark Mode"
      >
        {/* Sliding Thumb */}
        <div
          className={`
            flex items-center justify-center h-6 w-6 rounded-full bg-white dark:bg-slate-200
            shadow-md transition-all duration-500 ease-in-out transform
            ${isDarkMode ? "translate-x-7 rotate-[110deg]" : "translate-x-0 rotate-0"}
          `}
        >
          {isDarkMode ? (
            <IoMoonSharp className="w-3.5 h-3.5 text-blue-600 fill-current" />
          ) : (
            <RiSunFill className="w-4 h-4 text-orange-500 fill-current" />
          )}
        </div>

        {/* Labels/Background Icons (Subtle) */}
        <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none opacity-20">
          <RiSunFill className={`w-3.5 h-3.5 transition-opacity duration-300 ${isDarkMode ? "opacity-100" : "opacity-0"}`} />
          <IoMoonSharp className={`w-3 h-3 transition-opacity duration-300 ${!isDarkMode ? "opacity-100" : "opacity-0"}`} />
        </div>
      </button>
    </div>
  );
}

export default DarkMode;
