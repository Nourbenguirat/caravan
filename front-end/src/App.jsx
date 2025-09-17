import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import {fetchAllProducts}from './api/productApi'
import { useSelector, useDispatch } from 'react-redux';
import {setProduct} from './redux/productSlice'
import Homepage from './components/frontOffice/3-main/homepage'
import AboutPage from './components/frontOffice/4-about/about';
import ContactPage from './components/frontOffice/6-contact/contact';
import SignIn from './components/frontOffice/7-auth/SignIn';
import SignUp from './components/frontOffice/7-auth/SignUp';
import ItemPage from './components/frontOffice/8-item/ItemPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  const products = useSelector(state => state.productElement);
  const dispatch = useDispatch();
  //getinng the books from database using axios
  const getAllProducts = async () => {
    const data = await fetchAllProducts();
    console.log("productss", data);
    dispatch(setProduct(data.products));
  };
  useEffect(() => {
    getAllProducts();
  }, [products]);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/item" element={<ItemPage />} />
      </Routes>
    </Router>
  );
}

export default App
