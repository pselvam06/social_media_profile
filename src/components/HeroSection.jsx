import React from "react";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="cover-photo"></div>
      <div className="hero-profile">
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Profile"
          className="hero-pic"
        />
        <h2>Selvam P</h2>
        <p>Full Stack Development | Nature Lover 🌿 | Tech Enthusiast 💻</p>
      </div>
    </section>
  );
};

export default HeroSection;
