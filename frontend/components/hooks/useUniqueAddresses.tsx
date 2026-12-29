import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../Redux/app/store";
import { ethers } from "ethers";
import { contractAddresses } from "../../utils/exportJsons";
import { sepoliaTestnetId } from "../../utils/constants";

function useUniqueAddresses() {
  const { provider, nftContract } = useSelector((state: RootState) => state.blockchain);
  const [isLoading, setIsLoading] = useState(true);
  const [uniqueAddresses, setUniqueAddresses] = useState<string[]>([]);
  const [chainId, setChainId] = useState<string>(sepoliaTestnetId.toString());

  useEffect(() => {
    (async () => {
      const network = await provider?.getNetwork();
      if (network) setChainId(network.chainId.toString());
    })();
  }, [provider]);

  const myContractAddresses = contractAddresses[chainId] 
    ? Object.values(contractAddresses[chainId]).map((addr) => addr.toLowerCase())
    : [];

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      await nftContract?.queryFilter("Transfer", 0, "latest").then((events) => {
        events.map((event) => {
          let paddedAddress = event.topics[2];
          const address = ethers
            .getAddress(paddedAddress.slice(26))
            .toLowerCase();
          setUniqueAddresses((prev) => {
            if (!prev.includes(address)) {
              return [...prev, address];
            } else {
              return prev;
            }
          });
        });
      });
      setIsLoading(false);
      setUniqueAddresses((prev) => {
        const withOutContractAddresses = prev.filter((address) => !myContractAddresses.includes(address));
        return withOutContractAddresses;
      });
    })();
  }, []);

  return { uniqueAddresses, isLoading };
}

export default useUniqueAddresses;
