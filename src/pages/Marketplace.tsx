import React from 'react';
import { NFT } from '../types';

const mockNFTs: NFT[] = [
  {
    id: 1,
    name: 'Sample NFT 1',
    description: 'A beautiful NFT',
    imageUrl: 'https://via.placeholder.com/200',
    owner: '0x1234...abcd',
    price: 0.1,
    tokenId: 1,
  },
  {
    id: 2,
    name: 'Sample NFT 2',
    description: 'Another NFT',
    imageUrl: 'https://via.placeholder.com/200',
    owner: '0x5678...efgh',
    price: 0.2,
    tokenId: 2,
  },
];

const Marketplace: React.FC = () => {
  return (
    <div>
      <h2>NFT Marketplace</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {mockNFTs.map(nft => (
          <div key={nft.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <img src={nft.imageUrl} alt={nft.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <h3>{nft.name}</h3>
            <p>{nft.description}</p>
            <p>Price: {nft.price} ETH</p>
            <button>Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
