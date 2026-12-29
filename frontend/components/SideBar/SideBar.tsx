import React from "react";
import { IoNotificationsOutline, IoSearch, IoWallet } from "react-icons/io5";
import { TiHome } from "react-icons/ti";
import { AiFillMessage } from "react-icons/ai";
import { BsFillPersonFill, BsThreeDots } from "react-icons/bs";
import { FaDonate } from "react-icons/fa";
import { RiNftFill } from "react-icons/ri";
import { MdSell } from "react-icons/md";
import SideBarItem from "./SideBarItem";
import Link from "next/link";
import { tweetBoxModal } from "../../Redux/features/GlobalSlice";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { RootState } from "../../Redux/app/store";
import { setWalletAddress } from "../../Redux/features/BlockchainSlice";
import { NewTwitterLogo } from "../utils/svgs";
import { useRouter } from "next/router";

function SideBar() {
  const dispatch = useDispatch();
  const { profile, isSettingProfile, walletAddress } = useSelector(
    (state: RootState) => state.blockchain
  );
  const { isDarkMode } = useSelector((state: RootState) => state.global);
  const router = useRouter();

  function connectWallet() {
    if (window.ethereum) {
      (async () => {
        const { ethereum } = window;
        const connectedAccounts = (await ethereum.request({
          method: "eth_requestAccounts",
        })) as Array<string>;
        const walletAddr = connectedAccounts[0];
        dispatch(setWalletAddress(walletAddr));
        window.sessionStorage.setItem("walletAddress", walletAddr);
      })();
    }
  }

  return (
    <div className="col-span-2 flex h-screen flex-col border-r border-gray-100 dark:border-gray-800 sticky top-0 px-2 lg:px-6 py-4">
      {/* Top Section: Logo & Navigation */}
      <div className="flex flex-col items-center lg:items-start flex-grow">
        <Link passHref href="/home">
          <div className="mb-4 flex items-center justify-center h-12 w-12 rounded-full cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300">
            <NewTwitterLogo isDarkMode={isDarkMode} className="w-8 h-8" />
          </div>
        </Link>

        <nav className="flex flex-col gap-2 w-full">
          <SideBarItem Icon={TiHome} text="Home" />
          <SideBarItem Icon={AiFillMessage} text="Messages" />
          <SideBarItem Icon={BsFillPersonFill} text="Profile" />
          <SideBarItem Icon={FaDonate} text="FundMe" />
          <SideBarItem Icon={IoWallet} text="Wallet" />
          <SideBarItem Icon={RiNftFill} text="NFTProfile" />
          <SideBarItem Icon={MdSell} text="Marketplace" />
        </nav>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col gap-4 w-full">
          <button
            onClick={() => dispatch(tweetBoxModal())}
            className="group relative flex items-center justify-center w-full py-4 text-xl font-bold rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-all outline-none"
          >
            <span className="hidden lg:block">Tweet</span>
            <div className="lg:hidden">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </div>
          </button>

          <button 
            onClick={connectWallet} 
            className={`
              group w-full py-3 rounded-full font-bold text-sm lg:text-base border-2 transition-all active:scale-95
              ${walletAddress 
                ? "border-blue-50 dark:border-blue-900/20 bg-blue-50/10 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400" 
                : "border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-blue-500"}
            `}
          >
            <span className="hidden lg:block truncate px-4">
              {walletAddress
                ? `${walletAddress.slice(0, 7)}...${walletAddress.slice(-4)}`
                : "Connect Wallet"}
            </span>
            <div className="lg:hidden flex justify-center">
              <IoWallet className="w-6 h-6" />
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Section: Profile Switcher */}
      <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
        <button className="flex w-full items-center justify-between rounded-full p-2 lg:p-3 transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 group">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 flex-shrink-0">
              {isSettingProfile ? (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                </div>
              ) : (
                <Image
                  layout="fill"
                  className="rounded-full object-cover"
                  src={profile.avatar || "https://links.papareact.com/gll"}
                  alt="avatar"
                />
              )}
            </div>
            
            <div className="hidden lg:flex flex-col items-start truncate overflow-hidden">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate w-full">
                {profile?.userId || "User"}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 truncate w-full tracking-tight">
                @{profile?.userId?.split(" ")[0].toLowerCase() || "anon"}
              </p>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <BsThreeDots className="text-gray-500" />
          </div>
          
          {/* Logout Tooltip/Action Area (Simplified) */}
          {walletAddress && (
            <div 
              onClick={async (e) => {
                e.stopPropagation();
                await router.push("/");
                await window.ethereum.request({
                  method: "wallet_revokePermissions",
                  params: [{ eth_accounts: {} }],
                });
              }}
              className="absolute bottom-full mb-2 left-0 w-full hidden group-focus-within:block lg:group-hover:block transition-all opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
            >
               <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl p-2 animate-in fade-in slide-in-from-bottom-2">
                 <p className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl font-bold text-sm">
                   Log out
                 </p>
               </div>
            </div>
          )}
        </button>
      </div>
    </div>
  );
}

export default SideBar;
