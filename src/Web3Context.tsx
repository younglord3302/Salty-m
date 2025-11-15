import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserProvider, Signer } from 'ethers';

interface Web3ContextType {
  provider: BrowserProvider | null;
  signer: Signer | null;
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider');
  }
  return context;
};

interface Web3ProviderProps {
  children: React.ReactNode;
}

export const Web3Provider: React.FC<Web3ProviderProps> = ({ children }) => {
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<Signer | null>(null);
  const [address, setAddress] = useState<string | null>(null);

  const connect = async () => {
    if (typeof window.ethereum !== 'undefined') {
      const browserProvider = new BrowserProvider(window.ethereum);
      await browserProvider.send("eth_requestAccounts", []);
      const signer_instance = await browserProvider.getSigner();
      const address_temp = await signer_instance.getAddress();
      setProvider(browserProvider);
      setSigner(signer_instance);
      setAddress(address_temp);
    } else {
      alert('Please install MetaMask');
    }
  };

  const disconnect = () => {
    setProvider(null);
    setSigner(null);
    setAddress(null);
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', () => {
        disconnect();
      });
    }
  }, []);

  return (
    <Web3Context.Provider value={{ provider, signer, address, connect, disconnect }}>
      {children}
    </Web3Context.Provider>
  );
};

// Declare global for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}
