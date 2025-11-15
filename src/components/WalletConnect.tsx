import React from 'react';
import { useWeb3 } from '../Web3Context';

const WalletConnect: React.FC = () => {
  const { address, connect, disconnect } = useWeb3();

  return (
    <div>
      {address ? (
        <div>
          Connected: {address.slice(0, 6)}...{address.slice(-4)}
          <button onClick={disconnect}>Disconnect</button>
        </div>
      ) : (
        <button onClick={connect}>Connect Wallet</button>
      )}
    </div>
  );
};

export default WalletConnect;
