import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import IndexPage from './pages/IndexPage';
import BolygokPage from './pages/BolygokPage';
import HozzaadasPage from './pages/HozzaadasPage';
import TorlesPage from './pages/TorlesPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/bolygok" element={<BolygokPage />} />
        <Route path="/hozzaadas" element={<HozzaadasPage />} />
        <Route path="/bolygotorles" element={<TorlesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;