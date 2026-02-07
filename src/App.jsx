import React from "react";
import Home from "./pages/home/Home";
import Navbar from "./components/Navbar/Navbar";
import Login from "./pages/Login/Login";
import Footer from "./components/Footer/Footer";
const App = () => {
  return (
    <div>
      <Home />
      <Navbar />
    </div>
  );
};

export default App;
