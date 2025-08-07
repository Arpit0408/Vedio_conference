// src/App.jsx
import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import Home from './pages/home/home.jsx';
import Room from './pages/home/room.jsx';

import './App.css';
const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
                <Route path="/room/:roomId" element={<Room />} />

      </Routes>
  );
};

export default App;
