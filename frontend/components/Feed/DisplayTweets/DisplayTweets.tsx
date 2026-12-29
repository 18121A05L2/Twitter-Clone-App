import React from "react";
import Moment from "react-moment";
import { BiDotsHorizontalRounded } from "react-icons/bi";
import Link from "next/link";
import Actions from "./Actions";
import Image from "next/image";
import { postType, profileType } from "../../../Types/Feed.types";
import { nftPostType } from "../../../Types/blockchain.types";

function DisplayTweets({
  post,
  profile,
}: {
  post: postType;
  profile: nftPostType | profileType;
}) {
  return (
    <Link passHref href={`home/status/${post?.userId}/${post.ipfsHash}`}>
      <div className="group flex p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-all cursor-pointer">
        {/* Left: Avatar */}
        <div className="flex-shrink-0 mr-3">
          <Link passHref href={`profile/${post.address}`}>
            <div className="relative h-12 w-12 cursor-pointer transition-transform hover:brightness-90 active:scale-95">
              <Image
                layout="fill"
                className="rounded-full object-cover shadow-sm bg-gray-100 dark:bg-gray-800"
                src={post.avatar || "https://links.papareact.com/gll"}
                alt="user avatar"
              />
            </div>
          </Link>
        </div>

        {/* Right: Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header: User Info & Dots */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-bold text-gray-900 dark:text-gray-100 hover:underline">
                {post?.userId || "Crypto User"}
              </span>
              <span className="text-gray-500 dark:text-gray-500 text-sm truncate">
                @{post?.userId?.split(" ")[0].toLowerCase() || "anon"}
              </span>
              <span className="text-gray-400 dark:text-gray-600">·</span>
              <span className="text-sm text-gray-400 dark:text-gray-500 whitespace-nowrap">
                <Moment fromNow>{post?.timeStamp}</Moment>
              </span>
            </div>
            <button className="p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-500 transition-colors">
              <BiDotsHorizontalRounded className="h-5 w-5" />
            </button>
          </div>

          {/* Tweet Body */}
          <div className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-200 break-words mb-3">
            {post?.userInput}
          </div>

          {/* Social Actions */}
          <Actions post={post} />
        </div>
      </div>
    </Link>
  );
}

export default DisplayTweets;
