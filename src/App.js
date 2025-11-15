import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import './App.css';
export default function App(){
  return (
    <BrowserRouter>
      <div className="app">
        <header style={{background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.04)'}}>
          <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div><Link to="/"><strong>Shoply</strong></Link></div>
            <nav><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Cart</Link><Link to="/login">Login</Link></nav>
          </div>
        </header>
        <main className="container"><Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/products" element={<Products/>} />
          <Route path="/product/:id" element={<Product/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/login" element={<Login/>} />
        </Routes></main>
        <footer style={{textAlign:'center',padding:20,color:'#666'}}>© {p} 2025</footer>
      </div>
    </BrowserRouter>
  );
}
