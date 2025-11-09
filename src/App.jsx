import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProfileSidebar from "./components/ProfileSidebar";
import PostsFeed from "./components/PostsFeed";
import "./index.css";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />
      <div className="main-content">
        <ProfileSidebar />
        <PostsFeed />
      </div>
    </div>
  );
};

export default App;
