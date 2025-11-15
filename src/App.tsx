import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import WalletConnect from './components/WalletConnect';
import Marketplace from './pages/Marketplace';
import Profile from './pages/Profile';
import Mint from './pages/Mint';
import './App.css';

function App() {
  return (
    <div className="App">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', backgroundColor: '#f5f5f5' }}>
        <h1 style={{ margin: 0 }}>NFT Marketplace</h1>
        <nav>
          <Link to="/" style={{ margin: '0 10px', textDecoration: 'none' }}>Marketplace</Link>
          <Link to="/profile" style={{ margin: '0 10px', textDecoration: 'none' }}>Profile</Link>
          <Link to="/mint" style={{ margin: '0 10px', textDecoration: 'none' }}>Mint</Link>
        </nav>
        <WalletConnect />
      </header>
      <main style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Marketplace />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/mint" element={<Mint />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
