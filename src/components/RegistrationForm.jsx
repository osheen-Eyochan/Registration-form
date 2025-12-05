import React, { useState } from "react";
import './RegistrationForm.css';

const RegistrationForm = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
  });

  // Handle all input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
   alert(JSON.stringify(formData,null,2));
   setFormData({name:"",email:"",age:"",city:""})

    
  };

  return (
    <div>
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div>

          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="border-2 rounded p-2"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="border-2 rounded p-2"
          />

          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            placeholder="Enter your age"
            value={formData.age}
            onChange={handleChange}
            className="border-2 rounded p-2"
          />

          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="Enter your city"
            value={formData.city}
            onChange={handleChange}
            className="border-2 rounded p-2"
          />

        </div>

        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded" type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
