
import './App.css'

import React, { lazy, Suspense, useEffect, useState } from 'react'
import Header from './components/Header'
import Body from './components/Body'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import About from './components/About'
import Contact from './components/Contact'
import Error from './components/Error'
import ProductDetails from './components/ProductDetails'
import UserContext from './utils/UserContext' 
import { Provider } from 'react-redux';
import CartStore from './utils/CartStore';
import Cart from './components/Cart'

// import Grocery from './components/Grocery'




const App = () => {

  
  const [user, setUser] = useState("");

  useEffect(() => {
    let data = {
      name: "Sravani Gugamsetty",
    };
    setUser(data.name);
  }, []);
  
   const Grocery=lazy(()=>import("./components/Grocery"));
  return (
    <Provider store={CartStore}>
    <UserContext.Provider value={{logginuser:user,setUser}}>
   <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Body />} />   {/* Home Page */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/:proid" element={<ProductDetails/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/grocery" element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Grocery />
          </Suspense>
        } /> 
        <Route path="*" element={<Error />} />
      </Routes>

      <Footer />
    </Router>
    </UserContext.Provider>
    </Provider>
  

  );
};



export default App;