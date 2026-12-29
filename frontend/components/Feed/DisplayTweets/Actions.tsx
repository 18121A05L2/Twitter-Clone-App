import React from "react";
import { FaRegComment } from "react-icons/fa";
import { AiOutlineRetweet } from "react-icons/ai";
import { IoShareOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { commentAdded } from "../../../Redux/features/GlobalSlice";
import {
  modalStateChainging,
  tweetContent,
} from "../../../Redux/features/CommentSlice";
import Like from "./Like";
import { postType } from "../../../Types/Feed.types";

function Actions({ post }: { post?: postType }) {
  const dispatch = useDispatch();
  
  const iconWrapper = "flex items-center gap-1 group cursor-pointer transition-colors duration-200";
  const iconBase = "p-2 rounded-full transition-all duration-200 group-active:scale-90 w-9 h-9";
  const labelBase = "text-xs font-medium text-gray-500 transition-colors duration-200";

  return (
    <div className="flex items-center justify-between max-w-sm -ml-2">
      {/* Comment */}
      <div 
        onClick={(e) => {
          e.stopPropagation();
          dispatch(modalStateChainging());
          dispatch(tweetContent(post));
          dispatch(commentAdded());
        }}
        className={iconWrapper}
      >
        <div className={`${iconBase} group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-500`}>
          <FaRegComment className="w-full h-full text-gray-500 group-hover:text-blue-500" />
        </div>
        <span className={`${labelBase} group-hover:text-blue-500`}>
          {post?.comments?.length || 0}
        </span>
      </div>

      {/* Retweet */}
      <div className={iconWrapper}>
        <div className={`${iconBase} group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:text-emerald-500`}>
          <AiOutlineRetweet className="w-full h-full text-gray-500 group-hover:text-emerald-500" />
        </div>
        <span className={`${labelBase} group-hover:text-emerald-500`}>0</span>
      </div>

      {/* Like */}
      <Like post={post} iconBase={iconBase} labelBase={labelBase} />

      {/* Share */}
      <div className={iconWrapper}>
        <div className={`${iconBase} group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-500`}>
          <IoShareOutline className="w-full h-full text-gray-500 group-hover:text-blue-500" />
        </div>
      </div>
    </div>
  );
}

export default Actions;
