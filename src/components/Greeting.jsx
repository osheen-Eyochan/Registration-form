import React from 'react';
import '../styles/Greeting.css'; // CSS file for styling

const Greeting = ({ text }) => {
  // Get current hour (0-23)
  const hour = new Date().getHours();

  // Determine greeting based on time
  let greeting;
  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  return (
    <>
      <h1>{greeting} {text}</h1>
      <div className="image-container">
        <img src="pro.png" alt="Profile" />
        
      </div>
    </>
  );
};

export default Greeting;
