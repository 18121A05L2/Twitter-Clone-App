import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaRegCopy } from "react-icons/fa";
import { useRouter } from "next/router";
import { nftPostType } from "../../Types/blockchain.types";

function ViewProfile({
  profile,
  clearInput,
}: {
  profile: nftPostType;
  clearInput: () => void;
}) {
  const router = useRouter();
  const walletAddress = profile?.address;
  const isMessagesPage = router?.query?.component && router?.query?.component[0] === "messages";

  function handleClick() {
    clearInput();
  }

  function onCopyClick(e: React.MouseEvent) {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(walletAddress || "");
  }

  const profileHref = isMessagesPage 
    ? `/messages?address=${walletAddress}` 
    : `/profile?address=${walletAddress}`;

  return (
    <Link passHref href={profileHref}>
      <div
        onClick={handleClick}
        className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
      >
        <div className="relative h-10 w-10 flex-shrink-0">
          <Image
            layout="fill"
            className="rounded-full object-cover shadow-sm bg-gray-100 dark:bg-gray-800"
            src={profile?.avatar || "https://links.papareact.com/gll"}
            alt="avatar"
          />
        </div>

        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 overflow-hidden">
            <p className="font-bold text-sm text-gray-900 dark:text-gray-100 truncate">
              {profile?.userId || "Crypto User"}
            </p>
            <button 
              onClick={onCopyClick}
              className="p-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-500 transition-colors"
              title="Copy Address"
            >
              <FaRegCopy className="h-3 w-3" />
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 truncate font-mono">
            {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : ""}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default ViewProfile;
