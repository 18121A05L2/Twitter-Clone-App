import React, { useEffect, useState } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { clicked } from "../../../Redux/features/GlobalSlice";
import { useDispatch, useSelector } from "react-redux";
import axiosAPI from "../../../axios";
import { postType } from "../../../Types/Feed.types";
import { RootState } from "../../../Redux/app/store";

let twitterTone: HTMLAudioElement;

type propsType = {
  post?: postType;
  iconBase: string;
  labelBase: string;
};

function Like({ post, iconBase, labelBase }: propsType) {
  useEffect(() => {
    twitterTone = new Audio("/twitter-tone.mp3");
  }, []);
  
  const dispatch = useDispatch();
  const { profile } = useSelector((state: RootState) => state.blockchain);

  const postId = post?._id;
  const userId = "@" + profile.userId?.split(" ")[0].toLowerCase();
  const isLiked = post?.likes?.some((like) => like.userId === userId);

  async function handleLikes(e: React.MouseEvent) {
    e.stopPropagation();
    const data = {
      userId: userId,
      postId: postId,
    };

    try {
      await axiosAPI.post("/likes", JSON.stringify(data));
      dispatch(clicked());
    } catch (err) {
      console.error("Like error:", err);
    }
  }

  return (
    <div 
      className="flex items-center gap-1 group"
      onClick={(e) => {
        e.stopPropagation();
        twitterTone?.play().catch(() => {});
        handleLikes(e);
      }}
    >
      <div className={`${iconBase} group-hover:bg-rose-50 dark:group-hover:bg-rose-900/20 group-hover:text-rose-500`}>
        {isLiked ? (
          <AiFillHeart className="w-full h-full text-rose-500 animate-in zoom-in-50 duration-300" />
        ) : (
          <AiOutlineHeart className="w-full h-full" />
        )}
      </div>
      <span className={`${labelBase} group-hover:text-rose-500 ${isLiked ? "text-rose-500" : ""}`}>
        {post?.likes?.length || 0}
      </span>
    </div>
  );
}

export default Like;
