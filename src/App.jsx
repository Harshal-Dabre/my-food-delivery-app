import { useState } from "react";
import "./App.css";
import Header from "./Components/Header";
import Body from "./Components/Body";
import Footer from "./Components/Footer";
import RestaurantMenu from "./Components/RestaurantMenu";
import { Routes, Route } from "react-router-dom";
import AboutUs from "./AboutUs";


function App() {
  return (
    <>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element = {<Body />} />
          <Route path="/restaurant/:id" element = {<RestaurantMenu/>}/>
          <Route path="/aboutus" element = {<AboutUs/>}/>
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
