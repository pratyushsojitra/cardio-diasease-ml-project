import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingHearts from './components/FloatingHearts';
import Home from './pages/Home';
import Assessment from './pages/Assessment';
import Insights from './pages/Insights';
import About from './pages/About';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="main-layout">
        <div className="noise-overlay"></div>
        <FloatingHearts />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
