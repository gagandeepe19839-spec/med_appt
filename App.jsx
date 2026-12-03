import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Notification from "./Components/Notification/Notification";
import Sign_Up from "./Components/Sign_Up/Sign_Up";
import Login from "./Components/Login/Login";
import FindDoctorSearch from "./Components/FindDoctorSearch/FindDoctorSearch";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Notification />
        <Routes>
          <Route path="/signup" element={<Sign_Up />} />
          <Route path="/login" element={<Login />} />
          <Route path="/appointments" element={<FindDoctorSearch />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
