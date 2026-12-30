import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><HashRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="tentang" element={<About />} />
    <Route path="layanan" element={<Services />} />
    <Route path="produk" element={<Products />} />
    <Route path="portofolio" element={<Portfolio />} />
    <Route path="kontak" element={<Contact />} />
    <Route path="*" element={<Home />} />
  </Route></Routes></HashRouter></React.StrictMode>
);
