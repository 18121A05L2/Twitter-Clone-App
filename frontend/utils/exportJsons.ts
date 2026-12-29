import tempContractAddresses from "./Blockchain/foundry/contractAddresses.json";
import TwitterAbi from "./Blockchain/foundry/TwitterAbi.json";
import TwitterNftsAbi from "./Blockchain/foundry/TwitterNftsAbi.json";

type ContractAddresses = {
  [chainId: string]: {
    Twitter: string;
    TwitterProxy: string;
    TwitterV2: string;
    TwitterNfts: string;
  };
};

const contractAddresses: ContractAddresses = tempContractAddresses;
const chainSpecificAddresses: ContractAddresses = tempContractAddresses;

export { contractAddresses, chainSpecificAddresses, TwitterAbi, TwitterNftsAbi };
