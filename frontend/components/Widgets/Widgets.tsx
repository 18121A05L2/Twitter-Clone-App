import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ViewProfile from "./ViewProfile";
import { RootState } from "../../Redux/app/store";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import MessageSearch from "../Messages/MessageSearch";
import useUniqueAddresses from "../hooks/useUniqueAddresses";
import { nftPostType } from "../../Types/blockchain.types";

function Widgets() {
  const [search, setSearch] = useState<string>("");
  const [profiles, setProfiles] = useState<nftPostType[]>([]);
  const { nftContract, twitterContract } = useSelector(
    (state: RootState) => state.blockchain
  );
  const router = useRouter();
  const { uniqueAddresses, isLoading: isAdressesLoading } =
    useUniqueAddresses();

  const isMessagesPage =
    router?.query?.component && router?.query?.component[0] === "messages";
  function clearInput() {
    setSearch("");
  }
  useEffect(() => {
    const getProfilesData = async () => {
      if (!uniqueAddresses.length || !twitterContract) return;

      try {
        const profileResults = await Promise.all(
          uniqueAddresses.map(async (address): Promise<nftPostType | null> => {
            try {
              const profileUrl = await twitterContract.getProfile(address);
              if (!profileUrl || profileUrl === "" || profileUrl === "0x") return null;
              
              const res = await fetch(profileUrl);
              if (!res.ok) return null;
              
              const profileData = await res.json();
              return { ...profileData, address };
            } catch (err) {
              // Silently ignore failures for individual addresses (non-profile holders)
              return null;
            }
          })
        );
        
        const validProfiles = profileResults.filter((p): p is nftPostType => p !== null);
        setProfiles(validProfiles);
      } catch (error) {
        console.error("Failed to fetch profiles in Widgets:", error);
      }
    };

    getProfilesData();
  }, [uniqueAddresses, twitterContract]);

  return (
    <>
      {isMessagesPage ? (
        <MessageSearch profiles={profiles} />
      ) : (
        <div className="col-span-3 hidden lg:flex flex-col gap-4 p-4 sticky top-0 h-screen overflow-y-auto no-scrollbar">
          {/* Search Bar */}
          <div className="relative flex items-center group">
            <div className="absolute left-4 text-gray-400 group-focus-within:text-blue-500 transition-colors">
              <IoSearch className="h-5 w-5" />
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-100 dark:bg-gray-900/50 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-black rounded-full py-2.5 pl-12 pr-4 outline-none transition-all duration-200 text-sm font-medium"
              type="text"
              placeholder="Search users"
            />
          </div>

          {/* Search Results */}
          {search && (
            <div className="flex flex-col gap-1 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Search Results</h3>
              </div>
              <div className="flex flex-col max-h-[400px] overflow-y-auto no-scrollbar">
                {profiles?.filter((p) => p.userId?.toLowerCase().includes(search.toLowerCase())).length ? (
                  profiles
                    ?.filter((p) => p.userId?.toLowerCase().includes(search.toLowerCase()))
                    .map((p) => (
                      <ViewProfile
                        key={p.address}
                        profile={p}
                        clearInput={clearInput}
                      />
                    ))
                ) : (
                  <div className="p-8 text-center text-sm text-gray-500">
                    No results found for "{search}"
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Trends Placeholder (Optional but adds value) */}
          <div className="rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 p-4">
            <h3 className="text-xl font-bold mb-4">What's happening</h3>
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-0.5 cursor-pointer group">
                  <p className="text-xs text-gray-500">Trending in Crypto</p>
                  <p className="font-bold group-hover:underline">#Web3Social</p>
                  <p className="text-xs text-gray-500">24.5K Tweets</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Widgets;
