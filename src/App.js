import logo from './logo.svg';
import './App.css';
import Product from './Pages/Product';
import{BrowserRouter,Routes,Route}from 'react-router-dom'
import Nav from './Nav'

import Cart from './Pages/Cart'
function App() {
  return (
    <div >
      <BrowserRouter>
        <Nav />
        <Routes>
     
         <Route path='/cart' element={<Cart/>}/>
           <Route path='/product' element={<Product/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
