import React, { useState } from "react";
import Icons from "../Icons";
import { useDispatch } from "react-redux";
import { tweetAdded } from "../../../Redux/features/GlobalSlice";
import { tweetBoxModal } from "../../../Redux/features/GlobalSlice";
import Image from "next/image";
import { useSelector } from "react-redux";
import Link from "next/link";
import axiosAPI from "../../../axios";
import { RootState } from "../../../Redux/app/store";
import {
  localTestnetId,
  PINATA_GATEWAY_URL,
  sepoliaTestnetId,
  tokenDecimals,
} from "../../../utils/constants";
import { ethers } from "ethers";
import { postType } from "../../../Types/Feed.types";
import { useRouter } from "next/router";
import { chainSpecificAddresses } from "../../../utils/exportJsons";
import { toast } from "react-toastify";

function TweetBox() {
  const [isLoading, setIsLoading] = useState(false);
  const useLocalBlocakchain =
    process.env.NEXT_PUBLIC_USE_LOCAL_BLOCKCHAIN === "true";
  const { profile, twitterContract } = useSelector(
    (state: RootState) => state.blockchain
  );
  const router = useRouter();

  const [input, setInput] = useState<string>("");
  const dispatch = useDispatch();
  const tweetBoxModalState: boolean = useSelector(
    (state: any) => state.global.tweetBoxModalState
  );

  async function addTweetToIpfs() {
    if (!input || input.length > 256) return;
    setIsLoading(true);

    const data: postType = {
      timeStamp: new Date(),
      userInput: input,
      userId: profile.userId,
      avatar: profile.avatar,
      address: profile.address,
    };

    try {
      const userOwnedTokens = await twitterContract?.balanceOf();
      const userBalance = ethers.formatUnits(
        userOwnedTokens.toString(),
        tokenDecimals
      );

      if (Number(userBalance) <= 0) {
        toast("You don't have enough TWT", { type: "error" });
        router.push("/wallet");
        return;
      }

      if (profile.avatar) {
        const res = await axiosAPI.post("/uploadJsonToIpfs", JSON.stringify(data));
        const tweetUrl = `${PINATA_GATEWAY_URL}/${res.data.IpfsHash}`;

        // Note: We use chainSpecificAddresses internally if needed, 
        // but the twitterContract is already initialized in Redux.
        const txtResponse = await twitterContract?.tweet(tweetUrl, {
          value: ethers.parseUnits("1", tokenDecimals),
        });
        await txtResponse.wait();
        
        setInput("");
        dispatch(tweetAdded());
        if (tweetBoxModalState) dispatch(tweetBoxModal());
        toast("Tweet sent!", { type: "success" });
      } else {
        toast("Please set up your profile first!", { type: "warning" });
      }
    } catch (err: any) {
      console.error(err);
      toast(err.shortMessage || "Something went wrong", { type: "error" });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={`p-4 border-b border-gray-100 dark:border-gray-800 transition-opacity duration-300 ${isLoading ? "opacity-60 pointer-events-none" : "opacity-100"}`}>
      <div className="flex gap-4">
        <Link passHref href="/profile">
          <div className="relative h-12 w-12 flex-shrink-0 cursor-pointer transition-transform hover:brightness-90 active:scale-95">
            <Image
              className="rounded-full object-cover shadow-sm bg-gray-100 dark:bg-gray-800"
              src={profile.avatar || "https://links.papareact.com/gll"}
              alt="avatar"
              layout="fill"
            />
          </div>
        </Link>

        <div className="flex-1 flex flex-col">
          <textarea
            id="tweet_input"
            className="w-full text-xl bg-transparent outline-none resize-none placeholder-gray-500 dark:placeholder-gray-600 text-gray-900 dark:text-gray-100 min-h-[50px] max-h-[300px] py-2"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={tweetBoxModalState ? 6 : 2}
            placeholder={`What's happening, ${profile.userId?.split(" ")[0]}?`}
          />

          <div className={`mt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-3`}>
            {/* Icons */}
            <Icons />

            <div className="flex items-center gap-4">
              {input.length > 0 && (
                <div className="flex items-center">
                  <span className={`text-sm font-medium ${input.length > 240 ? "text-red-500" : "text-gray-400"}`}>
                    {256 - input.length}
                  </span>
                  <div className="ml-2 w-[1px] h-4 bg-gray-200 dark:border-gray-700" />
                </div>
              )}

              <button
                id="tweet_btn"
                className={`
                  px-6 py-2 rounded-full font-bold text-white transition-all duration-200 active:scale-95
                  ${!input || input.length > 256 || isLoading
                    ? "bg-blue-400 opacity-60 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600 shadow-md shadow-blue-500/20"}
                `}
                disabled={!input || input.length > 256 || isLoading}
                onClick={addTweetToIpfs}
              >
                {isLoading ? (
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Tweet"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TweetBox;
