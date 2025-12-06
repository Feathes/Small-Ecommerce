import React from "react";
import Navbar from "./component/navbar";
import Product from "./component/product";
import { Route, Routes, useLocation } from "react-router-dom";
import CartSection from "./component/cartsection/CartSection";
import Herosectionn from "./component/cartsection/Herosectionn";
import Mainfooter from "./Footer/Mainfooter";
import Productspage from "./Pages/Productspage";
import AboutPage from "./Pages/AboutPage";
import ContactPAge from "./Pages/ContactPAge";
import Productshowing from "./Pages/Productshowing";

const App = () => {
  const location = useLocation();
  let currentpath = location.pathname;
  return (
    <div>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Herosectionn />
              <Product />
            </>
          }
        />
        <Route path="/cart" element={<CartSection />} />
        <Route path="/products" element={<Productspage />}  />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPAge />} />
     <Route path="/product/:id" element={<Productshowing />} />
      </Routes>
      {currentpath !== "/cart" && <Mainfooter />}
    </div>
  );
};

export default App;
