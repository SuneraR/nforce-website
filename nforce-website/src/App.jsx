import "./App.css";
import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import TeamPage from "./pages/Team.jsx";
import Product from "./pages/Product.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import Login from "./components/Login";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";
import Blog from "./pages/Blog.jsx";
import Event from "./pages/Event.jsx";

function App() {
  const [isTrue,setTrue]=useState(false);
  return (
    isTrue?
    <Router>
      <AuthProvider>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our team" element={<TeamPage />} />
          <Route path="/merchandise" element={<Product />} />
          <Route
            path="/admin/*"
            element={<PrivateRoute component={AdminPanel} />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/events" element={<Event />} />

        </Routes>
        <Footer />
      </AuthProvider>
    </Router>
    :(<div className="flex justify-center items-center h-screen w-full ">
      <button className="text-[50px] button w-[400px] h-[400px]" onClick={()=>setTrue(true)}>
          Launch
          <div className="hoverEffect">
              <div></div>
          </div>
      </button>
  </div>)
  );
}

export default App;
