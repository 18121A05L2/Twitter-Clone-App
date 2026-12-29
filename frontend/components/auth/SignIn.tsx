import { useDispatch, useSelector } from "react-redux";
import { setWalletAddress } from "../../Redux/features/BlockchainSlice";
import {
  freeEthPublicAddress,
  mainnetEtherscanApi,
  sepoliaEtherscanApi,
  sepoliaExplorer,
} from "../../utils/constants";
import { NewTwitterLogo, Spinner } from "../utils/svgs";
import { RootState } from "../../Redux/app/store";
import { ethers } from "ethers";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useContracts from "../hooks/useContracts";
import DarkMode from "../utils/darkMode";
import { ConnectWallet } from "../utils/reusable";
import axiosAPI from "../../axios";
import { explorerPaths } from "../../utils/constants.json";
import Moment from "react-moment";
import { etherScanRes } from "../../Types/blockchain.types";
import { sortArray } from "../../utils/commonFunctions";
import MetamaskLogo from "../utils/Metamask";
import ThreeDotsLoading from "../utils/threeDotsLoading";

export default function SignIn() {
  useContracts();
  const [isEthWithGasLoading, setIsEthWithGasLoading] = useState(false);
  const [isFreeEthLoading, setIsFreeEthLoading] = useState(false);
  const [transaction, setTransaction] = useState("");
  const [isFreeEthAlreadySent, setIsFreeEthAlreadySent] =
    useState<etherScanRes[]>();
  const [isEtherScanLoading, setIsEtherScanLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { twitterContract, walletAddress, provider } = useSelector(
    (state: RootState) => state.blockchain
  );
  const [displayMetamask, setShouldDisplayMetamask] = useState(false);
  useEffect(() => {
    if (!walletAddress) return;
    const currentTimestamp = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    (async () => {
      const network = provider?.getNetwork
        ? await provider?.getNetwork()
        : null;
      const networkName = network?.name || "sepolia";
      const etherscanAPi =
        networkName === "sepolia" ? sepoliaEtherscanApi : mainnetEtherscanApi;
      const timeStamp = (currentTimestamp - twentyFourHours) / 1000;
      setIsEtherScanLoading(true);
      try {
        const { data }: { data: { result: etherScanRes[] } } = await axiosAPI.get(
          etherscanAPi,
          {
            params: {
              module: "account",
              action: "txlist",
              tag: "latest",
              address: walletAddress,
              startblock: 0,
              endblock: 99999999,
              sort: "asc",
              apikey: process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY,
            },
          }
        );

        const filteredData = data?.result?.filter(
          (item) =>
            Number(item.timeStamp) > timeStamp &&
            item?.from?.toLowerCase() === freeEthPublicAddress.toLowerCase()
        );
        const sortedData = sortArray(filteredData, "timeStamp", false);
        setIsFreeEthAlreadySent(filteredData);
      } catch (e) {
        console.error("Etherscan API error:", e);
      } finally {
        setIsEtherScanLoading(false);
      }
    })();
  }, [walletAddress, provider]);

  const { isDarkMode } = useSelector((state: RootState) => state.global);

  function connectWallet() {
    if (window.ethereum) {
      (async () => {
        setShouldDisplayMetamask(false);
        const fetchWalletAddress = await ConnectWallet();
        dispatch(setWalletAddress(fetchWalletAddress));
      })();
    } else {
      setShouldDisplayMetamask(true);
      toast("Please install Metamask to connect.", { type: "warning" });
    }
  }

  async function getEthWithGas() {
    setTransaction("");
    if (!walletAddress) {
      toast("Please connect your wallet first.", { type: "error" });
      return;
    }
    setIsEthWithGasLoading(true);
    const freeEth = 0.01;
    try {
      const tx = await twitterContract?.freeEth(ethers.parseEther(freeEth.toString()));
      const receipt = await tx.wait(1);
      setTransaction(
        `${sepoliaExplorer}/${explorerPaths.transaction}/${receipt.hash}`
      );
    } catch (err: any) {
      toast(err.shortMessage || "Transaction failed.", { type: "error" });
    } finally {
      setIsEthWithGasLoading(false);
    }
  }

  async function getFreeEth() {
    setTransaction("");
    if (Boolean(isFreeEthAlreadySent?.length)) return;
    if (!walletAddress) {
      toast("Please connect your wallet first.", { type: "error" });
      return;
    }
    setIsFreeEthLoading(true);
    try {
      const res = (await axiosAPI.post(
        "/sendEth",
        JSON.stringify({ address: walletAddress })
      )) as { data: { txHash: string; amount: string } };
      setTransaction(
        `${sepoliaExplorer}/${explorerPaths.transaction}/${res.data.txHash}`
      );
      toast(`You have received ${res.data.amount} ETH successfully!`, {
        type: "success",
      });
    } catch (err: any) {
      toast(err.shortMessage || "Request failed.", { type: "error" });
    } finally {
      setIsFreeEthLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen w-full bg-white dark:bg-black transition-colors duration-500 overflow-hidden">
      {/* Background/Left Hero Area */}
      <div className="hidden lg:flex w-7/12 relative items-center justify-center p-12 overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan-400 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-400 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>
        <div className="z-10 w-full max-w-lg">
          <NewTwitterLogo isDarkMode={true} className="w-56 h-56 mb-8 text-white drop-shadow-2xl" />
          <h1 className="text-7xl font-extrabold text-white tracking-tighter leading-tight drop-shadow-lg">
            Connect. <br /> Share. <br /> Belong.
          </h1>
          <p className="mt-6 text-xl text-white/80 font-medium">
            Join the conversation on the most secure, crypto-powered microblogging platform.
          </p>
        </div>
      </div>

      {/* Action / Right Sign-In Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute top-10 right-10">
          <DarkMode />
        </div>

        <div className="w-full max-w-md flex flex-col gap-8 md:gap-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="flex flex-col items-start gap-4">
            <div className="lg:hidden w-12 h-12 mb-4">
              <NewTwitterLogo isDarkMode={isDarkMode} className="w-full h-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold dark:text-gray-100 text-gray-900 tracking-tight">
              Happening now
            </h2>
            <p className="text-2xl font-semibold dark:text-gray-300 text-gray-700">
              Join Twitter today
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Connect Wallet Button */}
            <button
              onClick={connectWallet}
              className="group relative flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 overflow-hidden active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-6 h-6 flex-shrink-0">
                <MetamaskLogo width={24} height={24} />
              </div>
              <span className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate">
                {walletAddress ? 
                  `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : 
                  "Connect with Metamask"}
              </span>
            </button>

            {/* Metamask Link */}
            {displayMetamask && (
              <a
                href="https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 text-sm text-amber-600 hover:text-amber-500 font-semibold"
              >
                Install Metamask extension
              </a>
            )}
          </div>

          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-sm font-medium">or support your account</span>
            <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Get Eth (Gas) */}
            <button
              onClick={getEthWithGas}
              disabled={isEthWithGasLoading}
              className="flex items-center justify-center gap-3 w-full py-3 px-6 rounded-xl bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold text-sm transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {isEthWithGasLoading ? <Spinner /> : "Get 0.01 Testnet ETH (bear gas)"}
            </button>

            {/* Get Free Eth */}
            {!isEtherScanLoading ? (
              <button
                onClick={getFreeEth}
                disabled={isFreeEthLoading || Boolean(isFreeEthAlreadySent?.length)}
                className={`flex flex-col items-center justify-center gap-1 w-full py-3 px-6 rounded-xl border-2 transition-all duration-300 
                  ${Boolean(isFreeEthAlreadySent?.length) 
                    ? "bg-slate-50 dark:bg-slate-900/20 border-gray-100 dark:border-gray-800 text-gray-400 cursor-not-allowed" 
                    : "bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-900/30 text-orange-700 dark:text-orange-400 hover:border-orange-300 active:scale-[0.98]"}`}
              >
                {isFreeEthLoading ? (
                  <Spinner />
                ) : Boolean(isFreeEthAlreadySent?.length) ? (
                  <div className="text-xs text-center">
                    Already sent free ETH <Moment fromNow className="font-bold">{Number(isFreeEthAlreadySent![0]?.timeStamp) * 1000}</Moment>
                    <br />
                    Redeem again <Moment toNow subtract={{ hours: 24 }} className="font-bold">{Number(isFreeEthAlreadySent![0]?.timeStamp) * 1000}</Moment>
                  </div>
                ) : (
                  <span className="text-sm font-semibold">Get Free ETH (No Gas)</span>
                )}
              </button>
            ) : (
              <div className="flex justify-center p-3">
                <ThreeDotsLoading />
              </div>
            )}
          </div>

          {/* Bottom Bar / Nav */}
          <div className="mt-8 flex flex-col gap-3">
            {transaction && (
              <a 
                className="text-center text-blue-500 hover:text-blue-400 font-medium text-sm underline underline-offset-4 decoration-2" 
                href={transaction} 
                target="_blank" 
                rel="noreferrer"
              >
                Check Transaction Details
              </a>
            )}
            <a 
              className="flex items-center justify-center w-full py-4 text-lg font-bold rounded-2xl bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all active:scale-95" 
              href="/home"
            >
              Go to Home page
            </a>
          </div>
          
          <p className="mt-12 text-xs text-center text-gray-500 dark:text-gray-600">
            By joining, you agree to the Terms of Service and Privacy Policy, including Cookie Use.
          </p>
        </div>
      </div>
    </div>
  );
}
