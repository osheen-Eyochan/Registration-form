import React, { useState } from 'react';

const SimpleForm = () => {
  const [name, setName] = useState("");     
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();   // ✔ Correct spelling
    console.log("Name:", name);
    console.log("Email:", email);
    alert("Form submitted");
  };

  return (
    <div>
      <h1>Simple React Form</h1>
      <form onSubmit={handleSubmit}>
        <div>

          <label htmlFor="name">Name</label>
          <input 
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="email">Email</label>
          <input 
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}  // ✔ Correct setter
          />

        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default SimpleForm;
