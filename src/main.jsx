import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.scss';
import App from './App.jsx';
import { CartProvider } from './context/CartContext';
import { FavouritesProvider } from './context/FauvoriteContext.jsx';


createRoot(document.getElementById('root')).render(
     <StrictMode>
    <CartProvider>
              <FavouritesProvider>
                <App />
            </FavouritesProvider>   
       </CartProvider>
  </StrictMode>
);