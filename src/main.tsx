import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDOJSn7og7F8gH0i7VOzEWxHPxb9wllSV0",
  authDomain: "toto-todo-84b50.firebaseapp.com",
  projectId: "toto-todo-84b50",
  storageBucket: "toto-todo-84b50.firebasestorage.app",
  messagingSenderId: "516831792369",
  appId: "1:516831792369:web:d1f8dc8c45b91cc779ad50"
};

initializeApp(firebaseConfig);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='*' element={<Navigate to="/" />} />
      </Routes>
    </Router>
  </React.StrictMode>
)
