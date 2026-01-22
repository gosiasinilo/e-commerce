import { BrowserRouter, Route, Routes } from 'react-router';
import HomePage from './pages/HomePage/HomePage';
import CartPage from './pages/CartPage/CartPage';
import ProductPage from './pages/ProductPage/ProductPage';
import NavBar from './components/NavBar/NavBar';
import TopBar from './components/TopBar/TopBar';
import HeroSection from './components/HeroSection/HeroSection';

function App() {
  return (
    
      <BrowserRouter>
        <TopBar />
        <NavBar />
        <HeroSection />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
   
  );
}

export default App;
