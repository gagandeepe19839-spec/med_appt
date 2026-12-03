
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Notification from "./components/Notification";

import Home from "./pages/Home";
import Login from "./components/Login";
import SignUp from "./components/Sign_Up";

function App() {
  const [notification, setNotification] = useState({
    message: "",
    type: "success"
  });

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };

  const closeNotification = () => {
    setNotification({ message: "", type: "success" });
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

