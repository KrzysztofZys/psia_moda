import React from "react";
import "./App.scss";
import Nav from "./Components/Nav/Nav";
import Footer from "./Components/Footer/Footer";
import Seo from "./Components/Seo/Seo";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Gallery from "./pages/gallery";
import Prices from "./pages/prices";
import NotFound from "./pages/not-found";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Seo />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/prices" element={<Prices />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
