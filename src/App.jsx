import React from 'react'
import Home from "./pages/Home.jsx";
import VideoRoom from "./pages/VideoRoom.jsx";
import { Routes, Route } from "react-router-dom"; 

function App() {
  return (
    <>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/room/:roomID" element={<VideoRoom/>}/>
      </Routes>
    
    </>
  );
}

export default App
