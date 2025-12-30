import React, { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase';
import { ToastContainer } from 'react-toastify';   
import 'react-toastify/dist/ReactToastify.css';     

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const log = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Logged In");
        navigate('/');
      } else {
        console.log("Logged Out");
        navigate('/login');
      }
    });

   
    return () => log();
  }, []);

  return (
    <div>
      
      <ToastContainer theme="dark" position="top-right" autoClose={2000} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:movieid" element={<Player />} />
      </Routes>
    </div>
  );
}
