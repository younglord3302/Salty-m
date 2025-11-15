export interface NFT {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  owner: string;
  price: number | null;
  tokenId: number;
}

export interface Auction {
  id: number;
  tokenId: number;
  nftContract: string;
  seller: string;
  startingPrice: number;
  highestBid: number;
  highestBidder: string;
  endTime: Date;
  ended: boolean;
}
