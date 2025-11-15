// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract Marketplace is ReentrancyGuard {
    struct Listing {
        uint256 price;
        address seller;
        bool isActive;
    }

    struct Auction {
        uint256 tokenId;
        address nftContract;
        address seller;
        uint256 startingPrice;
        uint256 highestBid;
        address highestBidder;
        uint256 auctionEndTime;
        bool ended;
    }

    mapping(address => mapping(uint256 => Listing)) public listings;
    mapping(uint256 => Auction) public auctions;
    uint256 public auctionCount;

    event NFTListed(address indexed nftContract, uint256 indexed tokenId, address indexed seller, uint256 price);
    event NFTPurchased(address indexed nftContract, uint256 indexed tokenId, address indexed buyer, uint256 price);
    event AuctionCreated(uint256 indexed auctionId, address indexed nftContract, uint256 indexed tokenId, address seller, uint256 startingPrice, uint256 duration);
    event BidPlaced(uint256 indexed auctionId, address indexed bidder, uint256 bid);
    event AuctionEnded(uint256 indexed auctionId, address winner, uint256 amount);

    function listNFT(address nftContract, uint256 tokenId, uint256 price) external nonReentrant {
        require(price > 0, "Price must be greater than 0");
        require(IERC721(nftContract).ownerOf(tokenId) == msg.sender, "Only owner can list");
        require(IERC721(nftContract).getApproved(tokenId) == address(this) || IERC721(nftContract).isApprovedForAll(msg.sender, address(this)), "Contract must be approved");

        listings[nftContract][tokenId] = Listing(price, msg.sender, true);
        emit NFTListed(nftContract, tokenId, msg.sender, price);
    }

    function buyNFT(address nftContract, uint256 tokenId) external payable nonReentrant {
        Listing memory listing = listings[nftContract][tokenId];
        require(listing.isActive, "NFT not listed");
        require(msg.value >= listing.price, "Insufficient payment");

        delete listings[nftContract][tokenId];
        IERC721(nftContract).transferFrom(listing.seller, msg.sender, tokenId);
        payable(listing.seller).transfer(listing.price);

        if (msg.value > listing.price) {
            payable(msg.sender).transfer(msg.value - listing.price);
        }

        emit NFTPurchased(nftContract, tokenId, msg.sender, listing.price);
    }

    function createAuction(address nftContract, uint256 tokenId, uint256 startingPrice, uint256 duration) external nonReentrant {
        require(startingPrice > 0, "Starting price must be greater than 0");
        require(IERC721(nftContract).ownerOf(tokenId) == msg.sender, "Only owner can create auction");
        require(IERC721(nftContract).getApproved(tokenId) == address(this) || IERC721(nftContract).isApprovedForAll(msg.sender, address(this)), "Contract must be approved");

        uint256 auctionId = auctionCount++;
        auctions[auctionId] = Auction(tokenId, nftContract, msg.sender, startingPrice, 0, address(0), block.timestamp + duration, false);

        emit AuctionCreated(auctionId, nftContract, tokenId, msg.sender, startingPrice, duration);
    }

    function bid(uint256 auctionId) external payable nonReentrant {
        Auction storage auction = auctions[auctionId];
        require(block.timestamp < auction.auctionEndTime, "Auction ended");
        require(msg.value > auction.highestBid, "Bid too low");

        if (auction.highestBidder != address(0)) {
            payable(auction.highestBidder).transfer(auction.highestBid);
        }

        auction.highestBid = msg.value;
        auction.highestBidder = msg.sender;

        emit BidPlaced(auctionId, msg.sender, msg.value);
    }

    function endAuction(uint256 auctionId) external nonReentrant {
        Auction storage auction = auctions[auctionId];
        require(!auction.ended, "Auction already ended");
        require(block.timestamp >= auction.auctionEndTime || msg.sender == auction.seller, "Cannot end auction yet");

        auction.ended = true;

        if (auction.highestBidder != address(0)) {
            IERC721(auction.nftContract).transferFrom(auction.seller, auction.highestBidder, auction.tokenId);
            payable(auction.seller).transfer(auction.highestBid);
            emit AuctionEnded(auctionId, auction.highestBidder, auction.highestBid);
        } else {
            emit AuctionEnded(auctionId, address(0), 0);
        }
    }
}
