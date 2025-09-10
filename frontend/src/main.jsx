import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import PostDetail from './PostDetail';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/posts/:id" element={<PostDetail/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
