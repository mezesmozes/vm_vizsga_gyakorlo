import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Zenekarok from './pages/Zenekarok';
import HozzaadasEgyuttes from './pages/HozzaadasEgyuttes';

export default function App(): React.JSX.Element {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/zenekarok" element={<Zenekarok />} />
        <Route path="/hozzaadasEgyuttes" element={<HozzaadasEgyuttes />} />
      </Routes> 
    </BrowserRouter>
  );
}